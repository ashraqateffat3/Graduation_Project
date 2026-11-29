import { cn } from "@/lib/utils";
import type { ChatMessageData } from "./types";

export function ChatMessage({ message }: { message: ChatMessageData }) {
  const isUser = message.role === "user";

  return (
    // User messages go to the right, assistant messages to the left
    <div className={cn("flex", isUser ? "justify-end" : "justify-start")}>
      <div className="flex max-w-[75%] flex-col gap-2">
        <div
          className={cn(
            "rounded-2xl px-4 py-3 text-sm leading-relaxed",
            isUser
              ? "bg-gradient-to-br from-primary to-violet text-white shadow-[0_0_14px_rgba(217,70,239,0.35)]"
              : "border border-border bg-muted"
          )}
        >
          {message.text}
        </div>

        {/* Event card with a snapshot placeholder */}
        {message.event && (
          <div className="rounded-xl border border-accent bg-muted p-3 text-sm shadow-[0_0_12px_rgba(34,211,238,0.25)]">
            <p>
              {message.event.time} - Unrecognized person at{" "}
              {message.event.camera}
            </p>
            <p className="text-xs text-muted-foreground">
              Confidence {message.event.confidence}
            </p>
            <div className="mt-2 h-28 w-52 rounded-lg bg-gradient-to-br from-[#1a1240] to-card" />
          </div>
        )}
      </div>
    </div>
  );
}