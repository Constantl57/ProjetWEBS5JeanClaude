import type {
  Conversation,
  ConversationSummary,
  CreateMessageRequest,
  Message,
} from "../types/api";
import { apiClient } from "./ApiClient";

export function getConversations(token: string) {
  return apiClient.get<ConversationSummary[]>("/conversations", { token });
}

export function createConversation(token: string | null) {
  return apiClient.post<Conversation>("/conversations", { token });
}

export function getConversation(id: string, token: string | null) {
  return apiClient.get<Conversation>(
    `/conversations/${encodeURIComponent(id)}`,
    { token },
  );
}

export function sendMessage(id: string, content: string, token: string | null) {
  const body: CreateMessageRequest = { content };
  return apiClient.post<Message>(
    `/conversations/${encodeURIComponent(id)}/messages`,
    { body, token },
  );
}