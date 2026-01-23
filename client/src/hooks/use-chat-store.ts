import { create } from "zustand";
import { Conversation, Message, Contact, importDumpSchema } from "@shared/schema";
import { initialConversations } from "@/lib/data";
import { nanoid } from "nanoid";

interface ChatState {
  conversations: Conversation[];
  activeConversationId: string | number | null;
  currentUser: { name: string; avatar: string };
  searchQuery: string;
  isSidebarOpen: boolean;
  isTimerRunning: boolean;
  timerPaused: boolean;
  visitorId: string;
  currentTrialId: number | null;
  
  // Actions
  setActiveConversation: (id: string | number | null) => void;
  sendMessage: (text: string) => void;
  markAsRead: (conversationId: string | number) => void;
  createConversation: (contact: Contact) => void;
  setSearchQuery: (query: string) => void;
  toggleSidebar: () => void;
  importData: (json: unknown) => boolean;
  resetData: () => void;
  setTimerRunning: (running: boolean) => void;
  setTimerPaused: (paused: boolean) => void;
  setCurrentTrialId: (id: number | null) => void;
}

// Helper to simulate message delivery lifecycle
const simulateMessageStatus = (
  conversationId: string | number,
  messageId: string | number,
  set: any,
  get: any
) => {
  // 1. Sent -> Delivered (after 500-1000ms)
  setTimeout(() => {
    const { conversations } = get();
    const updated = conversations.map((c: Conversation) => {
      if (c.id !== conversationId) return c;
      return {
        ...c,
        messages: c.messages.map((m) => 
          m.id === messageId ? { ...m, status: "delivered" } : m
        ),
      };
    });
    set({ conversations: updated });

    // 2. Delivered -> Read (after 1000-2000ms IF active)
    setTimeout(() => {
      const { activeConversationId, conversations } = get();
      // Only mark read if the user is looking at this chat (or simulate "them" reading it)
      // For this simulation, let's assume "they" read it if we sent it.
      if (true) { 
        const updatedRead = conversations.map((c: Conversation) => {
          if (c.id !== conversationId) return c;
          return {
            ...c,
            messages: c.messages.map((m) => 
              m.id === messageId ? { ...m, status: "read" } : m
            ),
          };
        });
        set({ conversations: updatedRead });
      }
    }, 1500);

  }, 800);
};

// Generate or retrieve visitor ID from localStorage (browser-safe)
const getVisitorId = (): string => {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return nanoid(); // Fallback for SSR/test contexts
  }
  const key = 'whatsapp_visitor_id';
  try {
    let id = localStorage.getItem(key);
    if (!id) {
      id = nanoid();
      localStorage.setItem(key, id);
    }
    return id;
  } catch {
    return nanoid(); // Fallback if localStorage is blocked
  }
};

export const useChatStore = create<ChatState>((set, get) => ({
  conversations: initialConversations,
  activeConversationId: null,
  currentUser: { name: "Me", avatar: "https://github.com/shadcn.png" },
  searchQuery: "",
  isSidebarOpen: true,
  isTimerRunning: false,
  timerPaused: false,
  visitorId: getVisitorId(),
  currentTrialId: null,

  setActiveConversation: (id) => {
    set({ activeConversationId: id, isSidebarOpen: false }); // On mobile, close sidebar when selecting
    if (id) get().markAsRead(id);
  },

  sendMessage: (text) => {
    const { activeConversationId, conversations } = get();
    if (!activeConversationId) return;

    const messageId = nanoid();
    const newMessage: Message = {
      id: messageId,
      from: "me",
      text,
      ts: new Date(),
      status: "sent",
    };

    const updatedConversations = conversations.map((c) => {
      if (c.id === activeConversationId) {
        return {
          ...c,
          messages: [...c.messages, newMessage],
        };
      }
      return c;
    });

    // Move active conversation to top
    const activeConv = updatedConversations.find(c => c.id === activeConversationId);
    const otherConvs = updatedConversations.filter(c => c.id !== activeConversationId);
    
    if (activeConv) {
      set({ conversations: [activeConv, ...otherConvs] });
      
      // Start simulation of ticks
      simulateMessageStatus(activeConversationId, messageId, set, get);
    }
  },

  markAsRead: (conversationId) => {
    const { conversations } = get();
    const updated = conversations.map((c) => {
      if (c.id === conversationId) {
        return { ...c, unread: 0 };
      }
      return c;
    });
    set({ conversations: updated });
  },

  createConversation: (contact) => {
    const { conversations } = get();
    const newId = nanoid();
    const newConv: Conversation = {
      id: newId,
      contact,
      messages: [],
      unread: 0,
    };
    set({ 
      conversations: [newConv, ...conversations],
      activeConversationId: newId,
      isSidebarOpen: false 
    });
  },

  setSearchQuery: (query) => set({ searchQuery: query }),
  
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),

  importData: (json) => {
    try {
      const parsed = importDumpSchema.parse(json);
      // Transform dump to internal state format with IDs
      const importedConversations: Conversation[] = parsed.conversations.map((c, idx) => ({
        id: `imported-${idx}-${nanoid()}`,
        contact: {
          id: `contact-${idx}`,
          name: c.contact.name,
          phone: c.contact.phone,
          avatarColor: "bg-gray-500",
        },
        messages: c.messages.map((m, mIdx) => ({
          ...m,
          id: `msg-${idx}-${mIdx}`,
          ts: new Date(m.ts),
        })),
        unread: 0,
      }));
      
      set({ conversations: importedConversations, activeConversationId: null });
      return true;
    } catch (e) {
      console.error("Import failed", e);
      return false;
    }
  },

  resetData: () => set({ 
    conversations: initialConversations, 
    activeConversationId: null, 
    isTimerRunning: false,
    timerPaused: false,
    currentTrialId: null,
  }),
  
  setTimerRunning: (running) => set({ isTimerRunning: running }),
  setTimerPaused: (paused) => set({ timerPaused: paused }),
  setCurrentTrialId: (id) => set({ currentTrialId: id }),
}));

// Expose import to window for debugging/demo
(window as any).importConversationDump = (json: unknown) => {
  return useChatStore.getState().importData(json);
};
