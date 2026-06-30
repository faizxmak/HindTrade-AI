import { create } from 'zustand';

interface ChatStoreState {
  isOpen: boolean;
  welcomeMessage: string;
  setOpen: (status: boolean, message?: string) => void;
}

export const useChatStore = create<ChatStoreState>((set) => ({
  isOpen: false,
  welcomeMessage: '',
  setOpen: (status, message = '') => set({ isOpen: status, welcomeMessage: message }),
}));
