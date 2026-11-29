"use client";

import { useState } from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type ChatInputProps = {
  onSend: (text: string) => void;
  disabled?: boolean;
};

export function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [text, setText] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    // Ignore empty messages
    const trimmed = text.trim();
    if (!trimmed) return;

    onSend(trimmed);
    setText("");
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-3">
      <Input
        placeholder="Ask about events, areas, or cameras..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <Button type="submit" disabled={disabled} className="px-6">
        <Send size={16} />
        Send
      </Button>
    </form>
  );
}