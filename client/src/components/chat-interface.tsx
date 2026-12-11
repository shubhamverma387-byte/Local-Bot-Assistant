import { useState, useRef, useEffect } from "react";
import { useChatHistory, useSendMessage } from "@/hooks/use-chat";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";

export function ChatInterface() {
  const [input, setInput] = useState("");
  const { data: messages, isLoading } = useChatHistory();
  const { mutate: sendMessage, isPending } = useSendMessage();
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isPending) return;

    sendMessage(input);
    setInput("");
  };

  const hasMessages = messages && messages.length > 0;

  return (
    <div className="flex flex-col h-[500px] w-full bg-white rounded-2xl border border-border/50 shadow-xl overflow-hidden">
      {/* Header */}
      <div className="bg-primary/5 p-4 border-b border-border/50 flex items-center gap-3">
        <div className="bg-primary rounded-lg p-2 text-primary-foreground shadow-md shadow-primary/25">
          <Bot size={24} />
        </div>
        <div>
          <h3 className="font-bold text-foreground">Open AI / Gemini</h3>
          <p className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            Online & Ready to help
          </p>
        </div>
      </div>

      {/* Messages Area */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50 scrollbar-thin"
      >
        {isLoading ? (
          <div className="h-full flex flex-col items-center justify-center text-muted-foreground gap-2">
            <Loader2 className="h-8 w-8 animate-spin text-primary/50" />
            <p className="text-sm font-medium">Loading conversation...</p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {/* Default Greeting if no messages */}
            {!hasMessages && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex gap-3 max-w-[85%]"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary mt-1">
                  <Bot size={16} />
                </div>
                <div className="bg-white border border-border/50 p-4 rounded-2xl rounded-tl-none shadow-sm text-foreground text-sm">
                  <p>Hello! I'm your local business assistant. How can I help you today?</p>
                </div>
              </motion.div>
            )}

            {messages?.map((msg) => {
              const isBot = msg.role === "assistant";
              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 max-w-[85%] ${isBot ? "" : "ml-auto flex-row-reverse"}`}
                >
                  <div className={`
                    w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1
                    ${isBot ? "bg-primary/10 text-primary" : "bg-primary text-primary-foreground shadow-md shadow-primary/20"}
                  `}>
                    {isBot ? <Bot size={16} /> : <User size={16} />}
                  </div>
                  
                  <div className="flex flex-col gap-1">
                    <div className={`
                      p-3.5 rounded-2xl text-sm shadow-sm border
                      ${isBot 
                        ? "bg-white border-border/50 text-foreground rounded-tl-none" 
                        : "bg-primary text-primary-foreground border-transparent rounded-tr-none shadow-primary/10"}
                    `}>
                      {msg.content}
                    </div>
                    {msg.createdAt && (
                      <span className={`text-[10px] text-muted-foreground/60 px-1 ${!isBot && "text-right"}`}>
                        {format(new Date(msg.createdAt), "h:mm a")}
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}

            {/* Loading Indicator while mutation pending */}
            {isPending && (
               <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="flex gap-3 max-w-[85%]"
             >
               <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 text-primary mt-1">
                 <Bot size={16} />
               </div>
               <div className="bg-white border border-border/50 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                 <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                 <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                 <span className="w-2 h-2 bg-primary/40 rounded-full animate-bounce"></span>
               </div>
             </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 bg-white border-t border-border/50">
        <form onSubmit={handleSubmit} className="flex gap-3 relative">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type your message..."
            disabled={isPending}
            className="pl-4 pr-12 py-6 rounded-xl border-border bg-slate-50 focus:bg-white focus:ring-primary/20 transition-all text-base"
          />
          <Button 
            type="submit" 
            disabled={!input.trim() || isPending}
            size="icon"
            className="absolute right-2 top-1.5 h-9 w-9 rounded-lg bg-primary hover:bg-primary/90 text-primary-foreground transition-all shadow-md shadow-primary/20 disabled:opacity-50"
          >
            {isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
