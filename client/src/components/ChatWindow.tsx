import { useChatStore } from "@/hooks/use-chat-store";
import { Avatar } from "./Avatar";
import { MessageBubble } from "./MessageBubble";
import { Composer } from "./Composer";
import { ArrowLeft, MoreVertical, Search, Phone, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useRef } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";

export function ChatWindow() {
  const { 
    conversations, 
    activeConversationId, 
    setActiveConversation,
    toggleSidebar,
  } = useChatStore();
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const activeConversation = conversations.find((c) => c.id === activeConversationId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages]);

  if (!activeConversation) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#f0f2f5] chat-pattern">
        <div className="text-center p-8">
          <div className="w-32 h-32 mx-auto mb-4 rounded-full bg-[#00a884]/10 flex items-center justify-center">
            <svg className="w-16 h-16 text-[#00a884]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/>
            </svg>
          </div>
          <h2 className="text-2xl font-light text-[#41525d] mb-2">Chat Simulator</h2>
          <p className="text-[#667781] max-w-md">
            Select a conversation from the left to start chatting. Your messages will simulate delivery and read receipts.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-4 py-2 bg-[#f0f2f5] flex items-center gap-3 border-b border-border shrink-0">
        <Button 
          variant="ghost" 
          size="icon" 
          className="md:hidden text-[#54656f]"
          onClick={() => setActiveConversation(null)}
          data-testid="button-back"
        >
          <ArrowLeft className="w-5 h-5" />
        </Button>
        <Avatar 
          name={activeConversation.contact.name} 
          color={activeConversation.contact.avatarColor}
          className="w-10 h-10 text-sm"
        />
        <div className="flex-1 min-w-0">
          <div className="font-medium text-[#111b21] truncate" data-testid="text-contact-name">
            {activeConversation.contact.name}
          </div>
          <div className="text-xs text-muted-foreground">
            {activeConversation.contact.phone || "Click to view contact"}
          </div>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" className="text-[#54656f]">
            <Video className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-[#54656f]">
            <Phone className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-[#54656f]">
            <Search className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-[#54656f]">
            <MoreVertical className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 chat-pattern">
        <div className="max-w-3xl mx-auto space-y-1">
          {activeConversation.messages.map((msg) => (
            <MessageBubble key={msg.id} message={msg} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Composer */}
      <Composer />
    </div>
  );
}
