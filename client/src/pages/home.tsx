import { ChatList } from "@/components/ChatList";
import { ChatWindow } from "@/components/ChatWindow";
import { useChatStore } from "@/hooks/use-chat-store";
import { clsx } from "clsx";

export default function Home() {
  const { activeConversationId, isSidebarOpen } = useChatStore();

  return (
    <div className="flex h-screen w-full bg-[#f0f2f5]">
      {/* Background decoration */}
      <div className="fixed inset-0 bg-primary h-32 z-0" />
      
      {/* Main container */}
      <div className="relative z-10 flex w-full max-w-7xl mx-auto my-0 md:my-4 shadow-xl rounded-none md:rounded-lg overflow-hidden h-full md:h-[calc(100vh-2rem)]">
        {/* Left Panel - Chat List */}
        <div 
          className={clsx(
            "w-full md:w-[400px] lg:w-[420px] flex-shrink-0 border-r border-border bg-white",
            "absolute md:relative inset-0 z-20 transition-transform duration-200",
            activeConversationId && !isSidebarOpen ? "-translate-x-full md:translate-x-0" : "translate-x-0"
          )}
        >
          <ChatList />
        </div>

        {/* Right Panel - Chat Window */}
        <div 
          className={clsx(
            "flex-1 flex flex-col bg-white overflow-hidden",
            !activeConversationId && "hidden md:flex"
          )}
        >
          <ChatWindow />
        </div>
      </div>
    </div>
  );
}
