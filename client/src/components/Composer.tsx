import { useState, KeyboardEvent, useRef, useEffect } from "react";
import { Send, Smile, Plus, Mic } from "lucide-react";
import { useChatStore } from "@/hooks/use-chat-store";
import { Button } from "@/components/ui/button";

export function Composer() {
  const [text, setText] = useState("");
  const sendMessage = useChatStore((state) => state.sendMessage);
  const isTimerRunning = useChatStore((state) => state.isTimerRunning);
  const timerPaused = useChatStore((state) => state.timerPaused);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const isActive = isTimerRunning && !timerPaused;

  const handleSend = () => {
    if (text.trim() && isActive) {
      sendMessage(text.trim());
      setText("");
      // Reset height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // Auto-resize textarea
  const adjustHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = Math.min(textarea.scrollHeight, 120) + 'px';
    }
  };

  useEffect(() => {
    adjustHeight();
  }, [text]);

  return (
    <div className="px-4 py-3 bg-[#f0f2f5] border-t border-border flex items-end gap-2 sm:gap-4 shrink-0">
      {/* Attachments (visual only) */}
      <div className="flex gap-2 pb-2 text-muted-foreground">
        <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-transparent text-[#54656f]">
          <Plus className="w-6 h-6" />
        </Button>
      </div>

      {/* Input Area */}
      <div className="flex-1 bg-white rounded-lg flex items-center shadow-sm border border-transparent focus-within:border-white transition-colors">
        <Button variant="ghost" size="icon" className="h-10 w-10 text-[#54656f] hover:bg-transparent hidden sm:flex">
          <Smile className="w-6 h-6" />
        </Button>
        <textarea
          ref={textareaRef}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={isActive ? "Type a message" : "Start time trial to send messages"}
          rows={1}
          disabled={!isActive}
          className="w-full py-3 px-2 sm:px-0 bg-transparent resize-none focus:outline-none max-h-32 text-[15px] placeholder:text-gray-500 leading-6 disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      {/* Mic / Send Button */}
      <div className="pb-1">
        {text.trim() ? (
          <Button 
            onClick={handleSend} 
            size="icon" 
            className="h-10 w-10 rounded-full bg-primary hover:bg-primary/90 text-white shadow-sm transition-transform active:scale-95"
          >
            <Send className="w-5 h-5 ml-0.5" />
          </Button>
        ) : (
          <Button variant="ghost" size="icon" className="h-10 w-10 text-[#54656f] hover:bg-transparent">
            <Mic className="w-6 h-6" />
          </Button>
        )}
      </div>
    </div>
  );
}
