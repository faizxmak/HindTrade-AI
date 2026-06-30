import { create } from "zustand";
import type { TradeAsset } from "@/types/trade-asset";

interface ShowroomState {
  activeProduct: TradeAsset | null;
  setActiveProduct: (product: TradeAsset | null) => void;
  
  isModalOpen: boolean;
  setModalOpen: (isOpen: boolean) => void;
  
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  
  activeFilters: string[];
  setFilters: (filters: string[]) => void;
  clearFilters: () => void;
}

export const useShowroomStore = create<ShowroomState>((set) => ({
  activeProduct: null,
  setActiveProduct: (product) => set({ activeProduct: product }),
  
  isModalOpen: false,
  setModalOpen: (isOpen) => set({ isModalOpen: isOpen }),
  
  searchQuery: "",
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  activeFilters: [],
  setFilters: (filters) => set({ activeFilters: filters }),
  clearFilters: () => set({ activeFilters: [] }),
}));
