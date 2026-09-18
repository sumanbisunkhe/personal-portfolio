export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  role: ChatRole;
  content: string;
}

export const MAX_HISTORY = 12;
export const MAX_MESSAGE_LENGTH = 4000;

/**
 * Validate and normalize raw client-submitted chat history.
 * - Accepts only "user" and "assistant" roles (system is injected server-side).
 * - Truncates content and caps the number of messages sent to the model.
 */
export function sanitizeMessages(raw: unknown): ChatMessage[] {
  if (!Array.isArray(raw)) return [];

  const out: ChatMessage[] = [];
  for (const item of raw.slice(-MAX_HISTORY)) {
    if (!item || typeof item !== "object") continue;
    const msg = item as Record<string, unknown>;
    if (msg.role !== "user" && msg.role !== "assistant") continue;
    if (typeof msg.content !== "string") continue;
    const content = msg.content.slice(0, MAX_MESSAGE_LENGTH).trim();
    if (!content) continue;
    out.push({ role: msg.role, content });
    if (out.length >= MAX_HISTORY) break;
  }
  return out;
}