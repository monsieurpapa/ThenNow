import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Language } from '../types';

export const translations = {
  en: {
    nav: {
      howItWorks: "How It Works",
      discover: "Discover",
      pricing: "Pricing",
      faq: "FAQ",
      about: "About",
      newSearch: "New Search",
      getStarted: "Get Started"
    },
    hero: {
      titlePre: "Then",
      titlePost: "Now",
      subtitle: "The AI-powered time machine for political accountability. Instantly compare past promises with present realities.",
      placeholder: "Search a politician (e.g., 'Joe Biden')...",
      analyze: "Analyze",
      trending: "Trending",
      recent: "Recent Searches",
      clear: "Clear",
      analyzing: "Analyzing speeches and voting records..."
    },
    landing: {
      marquee: "Accountability in Politics • AI-Powered Fact Checking • Video Evidence • Historical Context • Unbiased Analysis",
      faceFacts: "FACE THE FACTS.",
      faceFactsDesc: "Politicians evolve. Sometimes they contradict themselves. We track the \"Then\" and the \"Now\" using advanced AI to bring you the raw, unfiltered evolution of political stances.",
      methodology: "Read Our Methodology",
      deepArchives: "Deep Archives",
      deepArchivesDesc: "Instantly scanning decades of speeches, interviews, and press releases to find the origin of a promise.",
      realTime: "Real-Time Grounding",
      realTimeDesc: "Verified against the latest Google Search results to ensure you have the most current context.",
      featured: "Featured Reports",
      trendingAnalysis: "Trending Analysis",
      viewArchive: "View Archive",
      faqTitle: "Common Questions",
      faqDesc: "Everything you need to know about how we analyze and verify political statements.",
      q1: "How accurate is the AI analysis?",
      a1: "We utilize the Gemini 2.5 Flash model grounded with live Google Search. Every claim is cross-referenced with reputable news sources and official records.",
      q2: "Is this tool politically biased?",
      a2: "No. The system is engineered to identify contradictions strictly based on factual record and text comparison, without partisan weighting.",
      pricing: {
        title: "Transparent Pricing",
        subtitle: "Truth should be free, but deep analysis takes resources. Choose the plan that fits your needs.",
        free: {
            title: "Citizen",
            price: "$0",
            features: ["3 Searches per day", "Basic Video Clips", "Last 5 Years History", "Ad-supported"]
        },
        pro: {
            title: "Activist",
            price: "$9",
            period: "/mo",
            features: ["Unlimited Searches", "HD Video Downloads", "Full Archive History", "Export Reports to PDF", "Flip-Flop Alerts"]
        },
        org: {
            title: "Newsroom",
            price: "Custom",
            features: ["API Access", "Team Seats", "White-label Reports", "Priority Support", "Batch Processing"]
        },
        cta: "Choose Plan"
      },
      about: {
        title: "About Then-Now",
        missionTitle: "Our Mission",
        mission: "To restore trust in democratic discourse by providing instant, unbiased comparisons of political statements over time. We believe voters deserve to see the full picture, not just the soundbite.",
        techTitle: "Our Technology",
        tech: "Powered by Google's Gemini 2.5 Flash, our engine processes vast amounts of video, audio, and text data in real-time. By using Multi-step Reasoning and Search Grounding, we trace the evolution of political stances with unprecedented accuracy."
      }
    },
    results: {
      badge: "AI Fact Check Report",
      subtitle: "Comparing historical promises vs. recent actions based on public record.",
      share: "Share this report",
      failed: "Analysis Failed",
      tryAgain: "Try Again",
      errorMsg: "Unable to find reliable data for this query. Please try another name.",
      shareSuccess: "Link copied to clipboard!",
      shareFail: "Could not share content.",
      reportIssue: "Flag Issue",
      issueReported: "Thanks! We will review this entry."
    },
    card: {
      then: "Then",
      now: "Now",
      analysis: "Analysis",
      copyCard: "Copy Text",
      verdict: {
        Contradiction: "Contradiction",
        Evolution: "Evolution",
        Consistent: "Consistent",
        Unclear: "Unclear"
      }
    },
    video: {
      title: "Source Evidence & Clips",
      openOriginal: "Open Original",
      youtube: "YouTube",
      video: "Video",
      source: "Source",
      smartSearch: "Watch Related Clip"
    },
    footer: "© 2024 Then-Now Fact Checker. All rights reserved."
  },
  fr: {
    nav: {
      howItWorks: "Comment ça marche",
      discover: "Découvrir",
      pricing: "Tarifs",
      faq: "FAQ",
      about: "À propos",
      newSearch: "Nouvelle recherche",
      getStarted: "Commencer"
    },
    hero: {
      titlePre: "Avant",
      titlePost: "Après",
      subtitle: "La machine à remonter le temps politique propulsée par l'IA. Comparez instantanément les promesses passées aux réalités présentes.",
      placeholder: "Rechercher un politicien...",
      analyze: "Analyser",
      trending: "Tendances",
      recent: "Recherches Récentes",
      clear: "Effacer",
      analyzing: "Analyse des discours et des votes..."
    },
    landing: {
      marquee: "Responsabilité politique • Vérification des faits par IA • Preuves vidéo • Contexte historique • Analyse impartiale",
      faceFacts: "REGARDEZ LES FAITS.",
      faceFactsDesc: "Les politiciens évoluent. Parfois, ils se contredisent. Nous suivons l'\"Avant\" et l'\"Après\" grâce à une IA avancée pour vous offrir l'évolution brute des positions politiques.",
      methodology: "Lire notre méthodologie",
      deepArchives: "Archives Profondes",
      deepArchivesDesc: "Analyse instantanée de décennies de discours, d'interviews et de communiqués de presse.",
      realTime: "Vérification Temps Réel",
      realTimeDesc: "Vérifié avec les derniers résultats Google Search pour garantir le contexte le plus actuel.",
      featured: "Rapports en Vedette",
      trendingAnalysis: "Analyses Populaires",
      viewArchive: "Voir les archives",
      faqTitle: "Questions Fréquentes",
      faqDesc: "Tout ce que vous devez savoir sur la façon dont nous analysons et vérifions les déclarations politiques.",
      q1: "Quelle est la précision de l'analyse IA ?",
      a1: "Nous utilisons le modèle Gemini 2.5 Flash couplé à Google Search. Chaque affirmation est recoupée avec des sources d'information réputées.",
      q2: "Cet outil est-il politiquement biaisé ?",
      a2: "Non. Le système est conçu pour identifier les contradictions strictement sur la base des faits et de la comparaison de textes, sans pondération partisane.",
      pricing: {
        title: "Tarifs Transparents",
        subtitle: "La vérité devrait être gratuite, mais l'analyse approfondie demande des ressources.",
        free: {
            title: "Citoyen",
            price: "0€",
            features: ["3 recherches par jour", "Clips vidéo basiques", "Historique 5 ans", "Publicité"]
        },
        pro: {
            title: "Activiste",
            price: "9€",
            period: "/mois",
            features: ["Recherches illimitées", "Téléchargements HD", "Archives complètes", "Export PDF", "Alertes contradictions"]
        },
        org: {
            title: "Rédaction",
            price: "Sur mesure",
            features: ["Accès API", "Accès équipe", "Rapports marque blanche", "Support prioritaire", "Traitement par lots"]
        },
        cta: "Choisir"
      },
      about: {
        title: "À propos de Then-Now",
        missionTitle: "Notre Mission",
        mission: "Rétablir la confiance dans le discours démocratique en fournissant des comparaisons instantanées et impartiales des déclarations politiques. Les électeurs méritent une vue d'ensemble.",
        techTitle: "Notre Technologie",
        tech: "Propulsé par Gemini 2.5 Flash de Google, notre moteur analyse de vastes quantités de données vidéo, audio et textuelles en temps réel pour tracer l'évolution des positions politiques avec précision."
      }
    },
    results: {
      badge: "Rapport de Vérification IA",
      subtitle: "Comparaison des promesses historiques vs actions récentes basées sur des archives publiques.",
      share: "Partager ce rapport",
      failed: "Échec de l'analyse",
      tryAgain: "Réessayer",
      errorMsg: "Impossible de trouver des données fiables pour cette requête. Veuillez essayer un autre nom.",
      shareSuccess: "Lien copié dans le presse-papiers !",
      shareFail: "Impossible de partager le contenu.",
      reportIssue: "Signaler",
      issueReported: "Merci ! Nous examinerons cette entrée."
    },
    card: {
      then: "Avant",
      now: "Maintenant",
      analysis: "Analyse",
      copyCard: "Copier",
      verdict: {
        Contradiction: "Contradiction",
        Evolution: "Évolution",
        Consistent: "Cohérent",
        Unclear: "Incertain"
      }
    },
    video: {
      title: "Preuves Sources et Clips",
      openOriginal: "Ouvrir l'original",
      youtube: "YouTube",
      video: "Vidéo",
      source: "Source",
      smartSearch: "Voir le clip associé"
    },
    footer: "© 2024 Then-Now Fact Checker. Tous droits réservés."
  },
  es: {
    nav: {
      howItWorks: "Cómo funciona",
      discover: "Descubrir",
      pricing: "Precios",
      faq: "Preguntas",
      about: "Nosotros",
      newSearch: "Nueva Búsqueda",
      getStarted: "Empezar"
    },
    hero: {
      titlePre: "Antes",
      titlePost: "Ahora",
      subtitle: "La máquina del tiempo política impulsada por IA. Compara al instante promesas pasadas con realidades presentes.",
      placeholder: "Buscar un político...",
      analyze: "Analizar",
      trending: "Tendencias",
      recent: "Búsquedas Recientes",
      clear: "Borrar",
      analyzing: "Analizando discursos y registros de votación..."
    },
    landing: {
      marquee: "Responsabilidad Política • Verificación de hechos con IA • Evidencia en Video • Contexto Histórico • Análisis Imparcial",
      faceFacts: "ENFRENTA LOS HECHOS.",
      faceFactsDesc: "Los políticos evolucionan. A veces se contradicen. Rastreamos el \"Antes\" y el \"Ahora\" usando IA avanzada para mostrarte la evolución cruda de las posturas políticas.",
      methodology: "Leer Metodología",
      deepArchives: "Archivos Profundos",
      deepArchivesDesc: "Escaneo instantáneo de décadas de discursos, entrevistas y comunicados de prensa.",
      realTime: "Verificación en Tiempo Real",
      realTimeDesc: "Verificado con los últimos resultados de Google Search para asegurar el contexto más actual.",
      featured: "Informes Destacados",
      trendingAnalysis: "Análisis de Tendencias",
      viewArchive: "Ver Archivo",
      faqTitle: "Preguntas Comunes",
      faqDesc: "Todo lo que necesitas saber sobre cómo analizamos y verificamos las declaraciones políticas.",
      q1: "¿Qué tan preciso es el análisis de IA?",
      a1: "Utilizamos el modelo Gemini 2.5 Flash conectado a Google Search. Cada afirmación se cruza con fuentes de noticias acreditadas.",
      q2: "¿Esta herramienta tiene sesgo político?",
      a2: "No. El sistema está diseñado para identificar contradicciones estrictamente basadas en registros fácticos y comparación de textos.",
      pricing: {
        title: "Precios Transparentes",
        subtitle: "La verdad debería ser gratuita, pero el análisis profundo requiere recursos.",
        free: {
            title: "Ciudadano",
            price: "0€",
            features: ["3 búsquedas por día", "Clips básicos", "Historial de 5 años", "Con anuncios"]
        },
        pro: {
            title: "Activista",
            price: "9€",
            period: "/mes",
            features: ["Búsquedas ilimitadas", "Descargas HD", "Archivo completo", "Exportar PDF", "Alertas de cambios"]
        },
        org: {
            title: "Redacción",
            price: "A medida",
            features: ["Acceso API", "Cuentas de equipo", "Informes marca blanca", "Soporte prioritario", "Procesamiento por lotes"]
        },
        cta: "Elegir"
      },
      about: {
        title: "Sobre Nosotros",
        missionTitle: "Nuestra Misión",
        mission: "Restaurar la confianza en el discurso democrático proporcionando comparaciones instantáneas e imparciales de declaraciones políticas. Creemos que los votantes merecen ver el panorama completo.",
        techTitle: "Nuestra Tecnología",
        tech: "Impulsado por Gemini 2.5 Flash de Google, nuestro motor analiza grandes cantidades de datos de video, audio y texto en tiempo real. Utilizando razonamiento de múltiples pasos, rastreados la evolución de las posturas políticas."
      }
    },
    results: {
      badge: "Informe de Verificación IA",
      subtitle: "Comparando promesas históricas vs acciones recientes basadas en registros públicos.",
      share: "Compartir informe",
      failed: "Análisis Fallido",
      tryAgain: "Intentar de Nuevo",
      errorMsg: "No se pudieron encontrar datos confiables para esta consulta. Por favor prueba con otro nombre.",
      shareSuccess: "¡Enlace copiado!",
      shareFail: "No se pudo compartir.",
      reportIssue: "Reportar",
      issueReported: "¡Gracias! Revisaremos esto."
    },
    card: {
      then: "Antes",
      now: "Ahora",
      analysis: "Análisis",
      copyCard: "Copiar",
      verdict: {
        Contradiction: "Contradicción",
        Evolution: "Evolución",
        Consistent: "Consistente",
        Unclear: "Poco claro"
      },
    },
    video: {
      title: "Evidencia de Fuente y Clips",
      openOriginal: "Abrir Original",
      youtube: "YouTube",
      video: "Video",
      source: "Fuente",
      smartSearch: "Ver clip relacionado"
    },
    footer: "© 2024 Then-Now Fact Checker. Todos los derechos reservados."
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['en'];
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('en');

  const value = {
    language,
    setLanguage,
    t: translations[language]
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
