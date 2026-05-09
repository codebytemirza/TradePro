import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AppState {
  symbol: string;
  timeframe: string;
  bars: number;
  filters: {
    categories: string[];
    elementTypes: string[];
  };
  analysisSessionId: string | null;
  chatSessionId: string | null;
  
  setSymbol: (symbol: string) => void;
  setTimeframe: (timeframe: string) => void;
  setBars: (bars: number) => void;
  setFilterCategories: (categories: string[]) => void;
  setFilterElementTypes: (types: string[]) => void;
  setAnalysisSessionId: (id: string | null) => void;
  setChatSessionId: (id: string | null) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      symbol: 'XAUUSDm',
      timeframe: '15M',
      bars: 500,
      filters: {
        categories: ['swings', 'fvg', 'ob', 'bos'],
        elementTypes: [],
      },
      analysisSessionId: null,
      chatSessionId: null,

      setSymbol: (symbol) => set({ symbol }),
      setTimeframe: (timeframe) => set({ timeframe }),
      setBars: (bars) => set({ bars }),
      setFilterCategories: (categories) => set((state) => ({ filters: { ...state.filters, categories } })),
      setFilterElementTypes: (elementTypes) => set((state) => ({ filters: { ...state.filters, elementTypes } })),
      setAnalysisSessionId: (id) => set({ analysisSessionId: id }),
      setChatSessionId: (id) => set({ chatSessionId: id }),
    }),
    {
      name: 'trading-app-storage',
    }
  )
);
