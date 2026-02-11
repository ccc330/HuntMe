import { create } from 'zustand';
import { ChatMessage, Demand } from '@/types';

interface AgentState {
  // UI State
  isChatOpen: boolean;
  isMinimized: boolean;
  unreadCount: number;

  // Chat State
  messages: ChatMessage[];
  isTyping: boolean;

  // Recommendations
  recommendedTasks: Demand[];
  isLoadingRecommendations: boolean;

  // Actions
  toggleChat: () => void;
  openChat: () => void;
  closeChat: () => void;
  minimizeChat: () => void;
  maximizeChat: () => void;

  // Message actions
  addMessage: (message: ChatMessage) => void;
  clearMessages: () => void;
  setTyping: (isTyping: boolean) => void;

  // Recommendation actions
  setRecommendedTasks: (tasks: Demand[]) => void;
  setLoadingRecommendations: (isLoading: boolean) => void;
  clearUnread: () => void;
}

export const useAgentStore = create<AgentState>((set) => ({
  // Initial state
  isChatOpen: false,
  isMinimized: false,
  unreadCount: 0,
  messages: [],
  isTyping: false,
  recommendedTasks: [],
  isLoadingRecommendations: false,

  // UI Actions
  toggleChat: () =>
    set((state) => ({
      isChatOpen: !state.isChatOpen,
      unreadCount: state.isChatOpen ? 0 : state.unreadCount,
    })),

  openChat: () =>
    set({
      isChatOpen: true,
      isMinimized: false,
      unreadCount: 0,
    }),

  closeChat: () =>
    set({
      isChatOpen: false,
      isMinimized: false,
    }),

  minimizeChat: () =>
    set({
      isMinimized: true,
    }),

  maximizeChat: () =>
    set({
      isMinimized: false,
    }),

  // Message Actions
  addMessage: (message) =>
    set((state) => ({
      messages: [...state.messages, message],
      unreadCount: state.isChatOpen ? 0 : state.unreadCount + 1,
    })),

  clearMessages: () =>
    set({
      messages: [],
    }),

  setTyping: (isTyping) =>
    set({ isTyping }),

  // Recommendation Actions
  setRecommendedTasks: (tasks) =>
    set({ recommendedTasks: tasks }),

  setLoadingRecommendations: (isLoading) =>
    set({ isLoadingRecommendations: isLoading }),

  clearUnread: () =>
    set({ unreadCount: 0 }),
}));
