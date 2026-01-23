import { useChatStore } from "@/hooks/use-chat-store";
import { Avatar } from "./Avatar";
import { format } from "date-fns";
import { clsx } from "clsx";
import { Search, RotateCcw, FileText, Play, Pause, Square, Settings } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useState, useEffect, useRef } from "react";
import { apiRequest } from "@/lib/queryClient";

export function ChatList() {
  const {
    conversations,
    activeConversationId,
    setActiveConversation,
    searchQuery,
    setSearchQuery,
    resetData,
    isTimerRunning,
    setTimerRunning,
    timerPaused,
    setTimerPaused,
    visitorId,
    currentTrialId,
    setCurrentTrialId,
  } = useChatStore();

  const [elapsedTime, setElapsedTime] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isTimerRunning && !timerPaused) {
      intervalRef.current = setInterval(() => {
        setElapsedTime((prev) => prev + 1);
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isTimerRunning, timerPaused]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartTimer = async () => {
    setTimerRunning(true);
    setTimerPaused(false);
    setElapsedTime(0);
    
    try {
      const response = await apiRequest("POST", "/api/trials/start", { visitorId });
      const trial = await response.json();
      setCurrentTrialId(trial.id);
    } catch (error) {
      console.error("Failed to start trial:", error);
    }
  };

  const handlePauseTimer = () => {
    setTimerPaused(!timerPaused);
  };

  const handleStopTimer = async () => {
    // Log the trial stop to the database
    if (currentTrialId) {
      try {
        await apiRequest("POST", "/api/trials/stop", { 
          trialId: currentTrialId, 
          durationSeconds: elapsedTime 
        });
      } catch (error) {
        console.error("Failed to stop trial:", error);
      }
    }
    
    setTimerRunning(false);
    setTimerPaused(false);
    setElapsedTime(0);
    setCurrentTrialId(null);
  };

  const isActive = isTimerRunning && !timerPaused;

  const handleConversationClick = (id: string | number) => {
    if (isActive) {
      setActiveConversation(id);
    }
  };

  const handleResetTrial = async () => {
    await handleStopTimer();
    resetData();
  };

  const filteredConversations = conversations
    .filter((c) => c.contact.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      const aTime = a.messages.length > 0 ? new Date(a.messages[a.messages.length - 1].ts).getTime() : 0;
      const bTime = b.messages.length > 0 ? new Date(b.messages[b.messages.length - 1].ts).getTime() : 0;
      return bTime - aTime;
    });

  const getLastMessage = (conv: typeof conversations[0]) => {
    if (conv.messages.length === 0) return "No messages yet";
    const last = conv.messages[conv.messages.length - 1];
    const prefix = last.from === "me" ? "You: " : "";
    return prefix + last.text.substring(0, 35) + (last.text.length > 35 ? "..." : "");
  };

  const getLastTime = (conv: typeof conversations[0]) => {
    if (conv.messages.length === 0) return "";
    const last = conv.messages[conv.messages.length - 1];
    const msgDate = new Date(last.ts);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    
    const isToday = msgDate.toDateString() === today.toDateString();
    const isYesterday = msgDate.toDateString() === yesterday.toDateString();
    const isThisYear = msgDate.getFullYear() === today.getFullYear();
    
    if (isToday) {
      return format(msgDate, "h:mm a");
    } else if (isYesterday) {
      return "Yesterday";
    } else if (isThisYear) {
      return format(msgDate, "MMM d");
    } else {
      return format(msgDate, "M/d/yy");
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="px-4 py-3 bg-[#f0f2f5] flex items-center justify-between border-b border-border shrink-0">
        <div className="flex items-center gap-3">
          <Avatar name="Me" className="w-10 h-10 text-sm bg-primary" />
        </div>
        <div className="flex items-center gap-1">
          {!isTimerRunning ? (
            <Button 
              variant="ghost" 
              size="sm"
              className="text-[#54656f] text-xs"
              onClick={handleStartTimer}
              data-testid="button-start-timer"
            >
              Start Time Trial
            </Button>
          ) : (
            <div className="flex items-center gap-1">
              <span className="font-mono text-sm font-medium text-[#111b21] min-w-[50px]" data-testid="text-timer">
                {formatTime(elapsedTime)}
              </span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-[#54656f] h-8 w-8"
                    onClick={handlePauseTimer}
                    data-testid="button-pause-timer"
                  >
                    {timerPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{timerPaused ? "Resume" : "Pause"}</p>
                </TooltipContent>
              </Tooltip>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="text-[#54656f] h-8 w-8"
                    onClick={handleStopTimer}
                    data-testid="button-stop-timer"
                  >
                    <Square className="w-4 h-4" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Stop</p>
                </TooltipContent>
              </Tooltip>
            </div>
          )}
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-[#54656f]" 
                onClick={handleResetTrial}
                data-testid="button-reset"
              >
                <RotateCcw className="w-5 h-5" />
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Reset the time trial</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-[#54656f]"
                data-testid="button-knowledge-base"
                asChild
              >
                <a 
                  href="https://www.notion.so/Digital-Marketing-Agency-BrightWave-Digital-Demo-Company-2d9b8f45a4c980a39e1fe264468617a6" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <FileText className="w-5 h-5" />
                </a>
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Download or view the demo knowledge database</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link href="/admin">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="text-[#54656f]"
                  data-testid="button-admin"
                >
                  <Settings className="w-5 h-5" />
                </Button>
              </Link>
            </TooltipTrigger>
            <TooltipContent>
              <p>Admin Panel</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>

      {/* Search */}
      <div className="px-3 py-2 bg-white border-b border-border shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search or start new chat"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-[#f0f2f5] border-none"
            data-testid="input-search"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredConversations.map((conv) => (
          <div
            key={conv.id}
            onClick={() => handleConversationClick(conv.id)}
            className={clsx(
              "flex items-center gap-3 px-3 py-3 border-b border-border/50 transition-colors",
              isActive ? "cursor-pointer" : "cursor-not-allowed opacity-60",
              activeConversationId === conv.id ? "bg-[#f0f2f5]" : isActive ? "hover:bg-[#f5f6f6]" : ""
            )}
            data-testid={`chat-item-${conv.id}`}
          >
            <Avatar 
              name={conv.contact.name} 
              color={conv.contact.avatarColor} 
              className="w-12 h-12 text-lg"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-medium text-[#111b21] truncate">{conv.contact.name}</span>
                <span className="text-xs text-muted-foreground shrink-0">{getLastTime(conv)}</span>
              </div>
              <div className="flex items-center justify-between gap-2 mt-0.5">
                <span className="text-sm text-muted-foreground truncate">{getLastMessage(conv)}</span>
                {conv.unread > 0 && (
                  <span className="shrink-0 w-5 h-5 rounded-full bg-primary text-white text-xs flex items-center justify-center">
                    {conv.unread}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
