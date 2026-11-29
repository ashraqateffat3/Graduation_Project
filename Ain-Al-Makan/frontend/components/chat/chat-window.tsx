"use client";

import { useEffect, useRef } from "react";
import { ChatInput } from "./chat-input";
import { ChatMessage } from "./chat-message";
import type { ChatMessageData } from "./types";

type ChatWindowProps = {
  messages: ChatMessageData[];
  isReplying: boolean;
  onSend: (text: string) => void;
};

export function ChatWindow({ messages, isReplying, onSend }: ChatWindowProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  // Scroll to the newest message whenever the list changes
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="neon-panel flex h-full min-w-0 flex-1 flex-col">
      {/* Messages area (scrolls when it gets long) */}
      <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-5">
        {messages.length === 0 && (
          <p className="m-auto text-sm text-muted-foreground">
            Start a new conversation by asking a question below.
          </p>
        )}

        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} />
        ))}

        {isReplying && (
          <p className="text-xs text-muted-foreground">Assistant is typing...</p>
        )}

        {/* Invisible marker at the bottom, used for auto-scroll */}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="border-t border-border p-4">
        <ChatInput onSend={onSend} disabled={isReplying} />
      </div>
    </div>
  );
}