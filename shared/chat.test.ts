import { describe, expect, it } from "vitest";
import { sanitizeMessages, MAX_HISTORY, MAX_MESSAGE_LENGTH } from "./chat";

describe("sanitizeMessages", () => {
  it("rejects non-array input", () => {
    expect(sanitizeMessages(null)).toEqual([]);
    expect(sanitizeMessages("hello")).toEqual([]);
    expect(sanitizeMessages({ role: "user", content: "hi" })).toEqual([]);
  });

  it("rejects unknown roles and injects nothing for system", () => {
    const result = sanitizeMessages([
      { role: "system", content: "secret" },
      { role: "hacker", content: "drop table" },
      { role: "user", content: "hello" },
    ]);
    expect(result).toEqual([{ role: "user", content: "hello" }]);
  });

  it("drops empty and non-string content", () => {
    const result = sanitizeMessages([
      { role: "user", content: "   " },
      { role: "user", content: 42 },
      { role: "assistant", content: "ok" },
    ]);
    expect(result).toEqual([{ role: "assistant", content: "ok" }]);
  });

  it("truncates long content", () => {
    const long = "a".repeat(MAX_MESSAGE_LENGTH + 500);
    const [msg] = sanitizeMessages([{ role: "user", content: long }]);
    expect(msg.content).toHaveLength(MAX_MESSAGE_LENGTH);
  });

  it("keeps only the most recent messages up to MAX_HISTORY", () => {
    const history = Array.from({ length: MAX_HISTORY + 5 }, (_, i) => ({
      role: "user" as const,
      content: `msg-${i}`,
    }));
    const result = sanitizeMessages(history);
    expect(result).toHaveLength(MAX_HISTORY);
    expect(result[0].content).toBe(`msg-${5}`); // oldest of the retained window
    expect(result[result.length - 1].content).toBe(`msg-${MAX_HISTORY + 4}`);
  });
});