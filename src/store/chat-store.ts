import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Message {
  role: 'assistant' | 'user' | 'system';
  content: string;
}

interface ChatStoreState {
  isOpen: boolean;
  welcomeMessage: string;
  threadId: string;
  messages: Message[];
  setOpen: (status: boolean, message?: string) => void;
  setMessages: (updater: Message[] | ((prev: Message[]) => Message[])) => void;
  clearChat: () => void;
}

// Generate a random UUID for the thread ID if not in browser
const generateId = () => typeof crypto !== 'undefined' ? crypto.randomUUID() : Math.random().toString(36).substring(7);

export const useChatStore = create<ChatStoreState>()(
  persist(
    (set) => ({
      isOpen: false,
      welcomeMessage: '',
      threadId: generateId(),
      messages: [],
      setOpen: (status, message = '') => set({ isOpen: status, welcomeMessage: message }),
      setMessages: (updater) => set((state) => ({
        messages: typeof updater === 'function' ? updater(state.messages) : updater
      })),
      clearChat: () => set({ messages: [], threadId: generateId() })
    }),
    {
      name: 'ekayan-chat-memory',
      partialize: (state) => ({ messages: state.messages, threadId: state.threadId }),
    }
  )
);
