import { create } from "zustand";
import type { userMessage } from "../types/ChatTypes";

type ChatState = {
  messages: userMessage[];
  currentMessage: userMessage | null;
  addMessage: (message: userMessage) => void;
  clearMessages: () => void;
};

export const useChatStore = create<ChatState>((set) => ({
  messages: [],
  currentMessage: null,
  addMessage: (message: userMessage) =>
    set((state) => ({
      messages: [...state.messages, message],
      currentMessage: message,
    })),
  clearMessages: () =>
    set({
      messages: [],
      currentMessage: null,
    }),
}));
