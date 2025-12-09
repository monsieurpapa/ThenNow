
export type Language = 'en' | 'fr' | 'es';

export interface Source {
  title: string;
  url: string;
}

export interface ComparisonPoint {
  topic: string;
  then: {
    statement: string;
    date: string;
    context: string;
  };
  now: {
    statement: string;
    date: string;
    context: string;
  };
  verdict: 'Contradiction' | 'Evolution' | 'Consistent' | 'Unclear';
  summary: string;
}

export interface FactCheckResult {
  politicianName: string;
  comparisons: ComparisonPoint[];
  sources: Source[];
}

export interface SearchState {
  status: 'idle' | 'loading' | 'success' | 'error';
  data: FactCheckResult | null;
  error?: string;
}

export type Plan = 'free' | 'pro' | 'enterprise';

export interface User {
  id: string;
  name: string;
  email: string;
  plan: Plan;
  dailySearches: number;
  lastSearchDate: string; // ISO Date string (YYYY-MM-DD)
  joinedDate: string;
}

export interface AuthContextType {
  user: User | null;
  login: (email: string) => Promise<void>;
  register: (name: string, email: string) => Promise<void>;
  logout: () => void;
  upgradePlan: (plan: Plan) => Promise<void>;
  incrementSearchCount: () => boolean; // Returns true if allowed, false if limit reached
  remainingSearches: number;
  isLoading: boolean;
}
