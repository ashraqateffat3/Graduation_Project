// Shape of a single chat message
export type ChatMessageData = {
  id: number;
  role: "user" | "assistant";
  text: string;
  // Optional event card shown under an assistant message
  event?: {
    time: string;
    camera: string;
    confidence: number;
  };
};
// A conversation is a titled list of messages
export type Conversation = {
  id: number;
  title: string;
  messages: ChatMessageData[];
};