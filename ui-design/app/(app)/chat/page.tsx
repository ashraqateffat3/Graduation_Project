import { ChatWorkspace } from "@/components/chat/chat-workspace";

export default function ChatPage() {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold">AI Assistant</h1>
      <ChatWorkspace />
    </div>
  );
}