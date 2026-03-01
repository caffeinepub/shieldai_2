import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bot, Send } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { formatRelativeTime } from "../lib/formatters";
import { getShieldBotResponse } from "../lib/shieldbot";
import type { ChatMessage } from "../types";

interface ChatPageProps {
  messages: ChatMessage[];
  onSendMessage: (content: string) => void;
}

const QUICK_CHIPS = [
  "What is phishing?",
  "Password tips",
  "How to spot scams",
  "VPN advice",
  "What is ransomware?",
  "2FA best practices",
];

export function ChatPage({ messages, onSendMessage }: ChatPageProps) {
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  function handleSend(text?: string) {
    const content = (text ?? input).trim();
    if (!content) return;
    setInput("");
    onSendMessage(content);
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
    }, 800);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 px-4 py-3 border-b border-border bg-card/50">
        <div className="flex items-center gap-3">
          <ShieldBotAvatar size="sm" />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-display font-bold text-base tracking-tight">
                ShieldBot
              </h1>
              <span className="flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-mono bg-[oklch(0.72_0.18_145_/_0.2)] text-[oklch(0.72_0.18_145)] border border-[oklch(0.72_0.18_145_/_0.4)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[oklch(0.72_0.18_145)] animate-pulse" />
                ONLINE
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground">
              AI Security Assistant
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <ScrollArea className="flex-1 px-4 py-4 scrollbar-thin">
        <div className="space-y-3">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.25 }}
                className={`flex items-end gap-2 ${msg.role === "user" ? "flex-row-reverse" : "flex-row"}`}
              >
                {msg.role === "bot" && (
                  <div className="flex-shrink-0 mb-1">
                    <ShieldBotAvatar size="xs" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "bg-card border border-border text-foreground rounded-bl-sm"
                  }`}
                >
                  {msg.role === "bot" ? (
                    <MarkdownText content={msg.content} />
                  ) : (
                    <span>{msg.content}</span>
                  )}
                  <p
                    className={`text-[10px] mt-1 ${
                      msg.role === "user"
                        ? "text-primary-foreground/60"
                        : "text-muted-foreground"
                    }`}
                  >
                    {formatRelativeTime(msg.timestamp)}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing indicator */}
          <AnimatePresence>
            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                className="flex items-end gap-2"
              >
                <ShieldBotAvatar size="xs" />
                <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3">
                  <div className="flex items-center gap-1">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce"
                      style={{ animationDelay: "0ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce"
                      style={{ animationDelay: "150ms" }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-bounce"
                      style={{ animationDelay: "300ms" }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div ref={bottomRef} />
        </div>
      </ScrollArea>

      {/* Quick chips */}
      <div className="flex-shrink-0 px-4 pt-2 pb-1">
        <div className="flex gap-2 overflow-x-auto scrollbar-thin pb-1">
          {QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => handleSend(chip)}
              className="flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-mono bg-secondary border border-border text-muted-foreground hover:border-primary/40 hover:text-primary transition-colors whitespace-nowrap"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Input */}
      <div className="flex-shrink-0 px-4 py-3 border-t border-border">
        <div className="flex items-center gap-2">
          <Input
            ref={inputRef}
            placeholder="Ask ShieldBot about security..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="bg-secondary border-border text-sm focus-visible:ring-neon-cyan"
          />
          <Button
            size="icon"
            onClick={() => handleSend()}
            disabled={!input.trim()}
            className="flex-shrink-0 bg-primary text-primary-foreground hover:bg-primary/80 disabled:opacity-40"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

function ShieldBotAvatar({ size }: { size: "xs" | "sm" }) {
  const sizeClass = size === "xs" ? "w-7 h-7 text-base" : "w-9 h-9 text-xl";
  return (
    <div
      className={`${sizeClass} rounded-full bg-gradient-to-br from-[oklch(0.78_0.18_198_/_0.3)] to-[oklch(0.65_0.15_270_/_0.3)] border border-[oklch(0.78_0.18_198_/_0.5)] flex items-center justify-center flex-shrink-0 glow-cyan`}
    >
      <Bot
        className={size === "xs" ? "w-4 h-4 text-neon" : "w-5 h-5 text-neon"}
      />
    </div>
  );
}

function parseInline(line: string): React.ReactNode {
  return line.split(/(\*\*[^*]+\*\*)/).map((part, j) => {
    const key = `${j}-${part.slice(0, 8)}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-bold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <span key={key}>{part}</span>;
  });
}

function MarkdownText({ content }: { content: string }) {
  const lines = content.split("\n");
  const isBullet = (line: string) =>
    line.startsWith("•") ||
    line.startsWith("✅") ||
    line.startsWith("🥇") ||
    line.startsWith("🥈") ||
    line.startsWith("🥉") ||
    line.startsWith("⚠️") ||
    line.startsWith("🚨") ||
    line.startsWith("🏆");

  return (
    <div className="space-y-1">
      {lines.map((line, i) => {
        const key = `line-${i}-${line.slice(0, 12)}`;
        if (!line.trim()) return <div key={key} className="h-1" />;
        const parsed = parseInline(line);
        if (isBullet(line)) {
          return (
            <div key={key} className="flex items-start gap-1 text-[13px]">
              {parsed}
            </div>
          );
        }
        return (
          <p key={key} className="text-[13px]">
            {parsed}
          </p>
        );
      })}
    </div>
  );
}
