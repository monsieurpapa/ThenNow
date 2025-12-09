import { GoogleGenAI } from "@google/genai";
import { FactCheckResult, ComparisonPoint, Source, Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const languageNames: Record<Language, string> = {
  en: "English",
  fr: "French",
  es: "Spanish"
};

// --- CACHE IMPLEMENTATION ---
const CACHE_PREFIX = 'tn_cache_v1_';
const CACHE_TTL = 24 * 60 * 60 * 1000; // 24 Hours

interface CacheEntry {
  timestamp: number;
  data: FactCheckResult;
}

const getCacheKey = (name: string, lang: Language) => {
  return `${CACHE_PREFIX}${lang}_${name.trim().toLowerCase()}`;
};

const getFromCache = (name: string, lang: Language): FactCheckResult | null => {
  try {
    const key = getCacheKey(name, lang);
    const stored = localStorage.getItem(key);
    if (!stored) return null;

    const entry: CacheEntry = JSON.parse(stored);
    if (Date.now() - entry.timestamp > CACHE_TTL) {
      localStorage.removeItem(key);
      return null;
    }
    return entry.data;
  } catch (e) {
    return null;
  }
};

const saveToCache = (name: string, lang: Language, data: FactCheckResult) => {
  try {
    const key = getCacheKey(name, lang);
    const entry: CacheEntry = {
      timestamp: Date.now(),
      data
    };
    localStorage.setItem(key, JSON.stringify(entry));
  } catch (e) {
    console.error("Cache save failed", e);
  }
};
// ----------------------------

export const checkPolitician = async (name: string, lang: Language = 'en'): Promise<FactCheckResult> => {
  // 1. Check Cache First
  const cached = getFromCache(name, lang);
  if (cached) {
    console.log("Serving from cache:", name);
    return cached;
  }

  try {
    const targetLang = languageNames[lang];
    const prompt = `
      Analyze politician "${name}". 
      Identify 2 to 3 distinct topics where they have significantly changed their stance, made contradictory promises, or "flip-flopped" between a past time ("Then") and recent times ("Now").
      
      Focus on major issues like economy, foreign policy, social issues.
      
      You MUST use the Google Search tool to find factual evidence. 
      CRITICAL: You MUST attempt to find YOUTUBE video links for these events.
      
      OUTPUT RULES:
      1. You MUST generate the content in ${targetLang}.
      2. The JSON keys must remain in English.
      3. For the "verdict" field, use EXACTLY one of: "Contradiction", "Evolution", "Consistent".
      4. Be concise. Summaries should be under 20 words.
      
      Return a STRICT JSON object with the following structure:
      {
        "politicianName": "${name}",
        "comparisons": [
          {
            "topic": "Topic Title in ${targetLang}",
            "then": {
              "statement": "Quote or summary of past stance in ${targetLang}",
              "date": "Approximate year or date",
              "context": "Context of the past speech/promise in ${targetLang}"
            },
            "now": {
              "statement": "Quote or summary of current stance in ${targetLang}",
              "date": "Approximate year or date",
              "context": "Context of the recent speech/action in ${targetLang}"
            },
            "verdict": "Contradiction" | "Evolution" | "Consistent",
            "summary": "A brief 1-sentence explanation in ${targetLang}."
          }
        ]
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
        thinkingConfig: { thinkingBudget: 0 } // Minimize latency for this specific task
      },
    });

    const text = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];

    // Extract JSON
    const jsonMatch = text.match(/```json\n([\s\S]*?)\n```/) || text.match(/\{[\s\S]*\}/);
    let parsedData: any = {};
    
    if (jsonMatch) {
      try {
        parsedData = JSON.parse(jsonMatch[0].replace(/```json|```/g, ''));
      } catch (e) {
        throw new Error("Failed to parse AI response.");
      }
    } else {
        try {
            parsedData = JSON.parse(text);
        } catch(e) {
             throw new Error("Invalid format received from AI.");
        }
    }

    // Map grounding chunks
    const groundingSources: Source[] = groundingChunks
      .map((chunk: any) => {
        if (chunk.web) {
          return { title: chunk.web.title, url: chunk.web.uri };
        }
        return null;
      })
      .filter((s: Source | null): s is Source => s !== null);

    // Smart Video Fallback
    const smartVideoSources: Source[] = [];
    if (parsedData.comparisons && Array.isArray(parsedData.comparisons)) {
         parsedData.comparisons.forEach((comp: any) => {
             if (comp.topic) {
                const query = `${name} ${comp.topic} speech`;
                smartVideoSources.push({
                    title: `Search: ${comp.topic} (Video)`,
                    url: `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
                });
             }
         });
    }

    const finalSources = [...groundingSources];
    if (finalSources.length < 4) {
        finalSources.push(...smartVideoSources.slice(0, 4 - finalSources.length));
    }
    const uniqueSources = Array.from(new Map(finalSources.map(item => [item.url, item])).values());

    const result = {
      politicianName: parsedData.politicianName || name,
      comparisons: parsedData.comparisons || [],
      sources: uniqueSources,
    };

    // 2. Save to Cache
    saveToCache(name, lang, result);

    return result;

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};
