import { Message } from "@shared/schema";
import { format } from "date-fns";
import { Check, CheckCheck } from "lucide-react";
import { clsx } from "clsx";

interface MessageBubbleProps {
  message: Message;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isMe = message.from === "me";
  
  return (
    <div className={clsx(
      "flex w-full mb-2",
      isMe ? "justify-end" : "justify-start"
    )}>
      <div className={clsx(
        "relative max-w-[85%] sm:max-w-[65%] px-3 py-1.5 rounded-lg text-sm sm:text-base shadow-sm",
        isMe ? "bg-[#d9fdd3] message-bubble-out text-gray-800" : "bg-white message-bubble-in text-gray-800"
      )}>
        {/* Message Text */}
        <div className="mr-6 pb-2 break-words whitespace-pre-wrap leading-relaxed">
          {message.text}
        </div>

        {/* Metadata (Time + Ticks) */}
        <div className="absolute bottom-1 right-2 flex items-center gap-1">
          <span className="text-[10px] text-gray-500 font-medium">
            {format(new Date(message.ts), "h:mm a")}
          </span>
          {isMe && (
            <span className={clsx(
              "text-[14px]",
              message.status === "read" ? "text-[#53bdeb]" : "text-gray-400"
            )}>
              {message.status === "sent" ? (
                <Check className="w-3 h-3" />
              ) : (
                <CheckCheck className="w-3 h-3" />
              )}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
