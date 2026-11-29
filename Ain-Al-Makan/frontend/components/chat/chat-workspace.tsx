"use client";

import { useState } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChatWindow } from "./chat-window";
import { ConversationList } from "./conversation-list";
import type { ChatMessageData, Conversation } from "./types";

// Temporary mock data. It will come from the backend later.
const initialConversations: Conversation[] = [
  {
    id: 1,
    title: "Lab 2 after-hours entries",
    messages: [
      { id: 1, role: "user", text: "Who entered Lab 2 yesterday after 6 PM?" },
      {
        id: 2,
        role: "assistant",
        text: "I found 3 events in Lab 2 after 6 PM. Two people were recognized and one was unrecognized.",
        event: { time: "18:42", camera: "CAM_LAB_02", confidence: 0.93 },
      },
    ],
  },
  {
    id: 2,
    title: "Library alert rule",
    messages: [
      {
        id: 1,
        role: "user",
        text: "Alert me if anyone enters the Library after 9 PM.",
      },
      {
        id: 2,
        role: "assistant",
        text: "Rule created: Library, 9 PM to 7 AM. I will alert you here and on Telegram.",
      },
    ],
  },
];

export function ChatWorkspace() {
  const [conversations, setConversations] =
    useState<Conversation[]>(initialConversations);
  const [activeId, setActiveId] = useState(1);
  // The id of the conversation waiting for a reply (null if none)
  const [replyingId, setReplyingId] = useState<number | null>(null);
    // Whether the conversations list is visible
  const [isListOpen, setIsListOpen] = useState(true);

  const activeConversation = conversations.find((c) => c.id === activeId);

  function handleNewChat() {
    const newConversation: Conversation = {
      id: Date.now(),
      title: "New chat",
      messages: [],
    };
    // Put the new chat at the top of the list and open it
    setConversations((prev) => [newConversation, ...prev]);
    setActiveId(newConversation.id);
  }

  // Add a message to one specific conversation
  function addMessage(conversationId: number, message: ChatMessageData) {
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId
          ? { ...c, messages: [...c.messages, message] }
          : c
      )
    );
  }

  function handleSend(text: string) {
    // Remember which conversation this message belongs to,
    // so the reply goes to the right place even if the user switches chats
    const conversationId = activeId;

    // Use the first message as the conversation title
    setConversations((prev) =>
      prev.map((c) =>
        c.id === conversationId && c.messages.length === 0
          ? { ...c, title: text.length > 28 ? text.slice(0, 28) + "..." : text }
          : c
      )
    );

    addMessage(conversationId, { id: Date.now(), role: "user", text });
    setReplyingId(conversationId);

    // Fake assistant reply. It will be replaced by a real API call later.
    setTimeout(() => {
      addMessage(conversationId, {
        id: Date.now() + 1,
        role: "assistant",
        text: "This is a temporary reply. The real assistant will answer once the backend is connected.",
      });
      setReplyingId(null);
    }, 1000);
  }

  return (
    <div className="flex h-[calc(100vh-12rem)] gap-4">
      {isListOpen && (
        <ConversationList
          conversations={conversations}
          activeId={activeId}
          onSelect={setActiveId}
          onNew={handleNewChat}
        />
      )}

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        {/* Toggle button for the conversations list */}
        <div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsListOpen((prev) => !prev)}
          >
            {isListOpen ? (
              <PanelLeftClose size={16} />
            ) : (
              <PanelLeftOpen size={16} />
            )}
            {isListOpen ? "Hide chats" : "Show chats"}
          </Button>
        </div>

        <div className="min-h-0 flex-1">
          <ChatWindow
            messages={activeConversation?.messages ?? []}
            isReplying={replyingId === activeId}
            onSend={handleSend}
          />
        </div>
      </div>
    </div>
  );
}