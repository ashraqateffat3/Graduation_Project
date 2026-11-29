import { MessageSquare, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Conversation } from "./types";

type ConversationListProps = {
  conversations: Conversation[];
  activeId: number;
  onSelect: (id: number) => void;
  onNew: () => void;
};

export function ConversationList({
  conversations,
  activeId,
  onSelect,
  onNew,
}: ConversationListProps) {
  return (
    <aside className="neon-panel flex h-full w-64 shrink-0 flex-col gap-3 p-3">
      <Button onClick={onNew} className="w-full">
        <Plus size={16} />
        New Chat
      </Button>

      <p className="px-1 text-xs text-muted-foreground">Recent</p>

      <ul className="flex flex-1 flex-col gap-1 overflow-y-auto">
        {conversations.map((conversation) => (
          <li key={conversation.id}>
            <button
              onClick={() => onSelect(conversation.id)}
              className={cn(
                "flex w-full items-center gap-2 rounded-lg border border-transparent px-3 py-2.5 text-left text-sm text-muted-foreground transition-all hover:bg-muted hover:text-foreground",
                conversation.id === activeId &&
                  "border-primary bg-primary/15 text-white shadow-[0_0_14px_rgba(217,70,239,0.3)]"
              )}
            >
              <MessageSquare size={16} className="shrink-0" />
              <span className="truncate">{conversation.title}</span>
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}