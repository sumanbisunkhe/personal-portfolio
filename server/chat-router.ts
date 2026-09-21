import express from "express";
import fs from "node:fs";
import type { IncomingMessage, ServerResponse } from "node:http";
import path from "node:path";
import type { Request, Response } from "express";
import { AI_SYSTEM_PROMPT } from "../shared/ai-system-prompt";
import { sanitizeMessages } from "../shared/chat";

// Load .env from the project root so keys work in dev (Vite middleware) and
// production (node dist/index.js) without extra tooling. Never overrides real
// environment variables.
function loadEnvFile(): void {
  try {
    const envPath = path.join(process.cwd(), ".env");
    const raw = fs.readFileSync(envPath, "utf8");
    for (const line of raw.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith("#")) continue;
      const eq = trimmed.indexOf("=");
      if (eq <= 0) continue;
      const key = trimmed.slice(0, eq).trim();
      let value = trimmed.slice(eq + 1).trim();
      if (value.startsWith('"') && value.endsWith('"')) {
        value = value.slice(1, -1).replace(/\\"/g, '"');
      }
      if (process.env[key] === undefined) process.env[key] = value;
    }
  } catch {
    // no .env present — real environment variables are used instead
  }
}

loadEnvFile();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
const apiKey = GEMINI_API_KEY || OPENAI_API_KEY;
const usingGemini = Boolean(GEMINI_API_KEY);

const OPENAI_BASE_URL = (
  process.env.OPENAI_BASE_URL ||
  (usingGemini
    ? "https://generativelanguage.googleapis.com/v1beta/openai"
    : "https://api.openai.com/v1")
).replace(/\/+$/, "");
const OPENAI_MODEL =
  process.env.OPENAI_MODEL ||
  process.env.GEMINI_MODEL ||
  (usingGemini ? "gemini-3.5-flash" : "gpt-4o-mini");
const AI_RATE_LIMIT_MAX = Number(process.env.AI_RATE_LIMIT_MAX || 25);
const AI_RATE_LIMIT_WINDOW_MS = Number(
  process.env.AI_RATE_LIMIT_WINDOW_MS || 10 * 60 * 1000
);
const AI_TIMEOUT_MS = Number(process.env.AI_TIMEOUT_MS || 60_000);
const AI_RETRY_COUNT = Number(process.env.AI_RETRY_COUNT || 2);
const MAX_BODY_BYTES = 256 * 1024;

type ChatRequest = Pick<IncomingMessage, "headers" | "socket" | "on"> &
  AsyncIterable<unknown> & { body?: unknown };
type ChatResponse = Pick<
  ServerResponse,
  | "statusCode"
  | "setHeader"
  | "end"
  | "flushHeaders"
  | "write"
  | "writableEnded"
  | "on"
>;

// This handler only uses APIs available on both the Express Response and the
// raw Node/connect Response, so it can be mounted by the Vite dev server too.

function clientIp(req: ChatRequest): string {
  const xff = req.headers["x-forwarded-for"];
  if (typeof xff === "string" && xff) return xff.split(",")[0].trim();
  return req.socket.remoteAddress || "unknown";
}

const rateBuckets = new Map<string, number[]>();

function rateLimited(ip: string): boolean {
  const now = Date.now();
  const hits = (rateBuckets.get(ip) || []).filter(
    (t) => now - t < AI_RATE_LIMIT_WINDOW_MS
  );
  if (hits.length >= AI_RATE_LIMIT_MAX) {
    rateBuckets.set(ip, hits);
    return true;
  }
  hits.push(now);
  rateBuckets.set(ip, hits);
  return false;
}

async function readJsonBody(req: ChatRequest): Promise<unknown> {
  const rawBody = req.body;
  if (rawBody !== undefined) return rawBody;

  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk)
      ? chunk
      : Buffer.from(chunk as string | Uint8Array);
    size += buf.length;
    if (size > MAX_BODY_BYTES) return null;
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  if (!raw.trim()) return undefined;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function json(res: ChatResponse, status: number, payload: object): void {
  res.statusCode = status;
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(payload));
}

function wait(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(timer);
        reject(new DOMException("The operation was aborted", "AbortError"));
      },
      { once: true }
    );
  });
}

async function fetchUpstream(
  messages: ReturnType<typeof sanitizeMessages>,
  signal: AbortSignal
): Promise<globalThis.Response> {
  for (let attempt = 0; ; attempt += 1) {
    const upstream = await fetch(`${OPENAI_BASE_URL}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        stream: true,
        messages: [{ role: "system", content: AI_SYSTEM_PROMPT }, ...messages],
      }),
      signal,
    });

    if (![429, 500, 502, 503, 504].includes(upstream.status) || attempt >= AI_RETRY_COUNT) {
      return upstream;
    }

    await upstream.body?.cancel();
    await wait(400 * 2 ** attempt, signal);
  }
}

export async function handleChat(req: ChatRequest, res: ChatResponse): Promise<void> {
  if (rateLimited(clientIp(req))) {
    json(res, 429, {
      error: "Too many requests. Please try again in a few minutes.",
    });
    return;
  }

  if (!apiKey) {
    json(res, 503, {
      error: "AI assistant is not configured yet. Please check back soon.",
    });
    return;
  }

  const body = await readJsonBody(req);
  if (body === null) {
    json(res, 400, { error: "Request body must be valid JSON." });
    return;
  }

  const messages = sanitizeMessages((body as { messages?: unknown })?.messages);

  res.setHeader("Content-Type", "application/x-ndjson");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.flushHeaders();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), AI_TIMEOUT_MS);
  let clientClosed = false;
  res.on("close", () => {
    clientClosed = true;
    controller.abort();
  });

  try {
    const upstream = await fetchUpstream(messages, controller.signal);

    if (!upstream.ok || !upstream.body) {
      const detail = await upstream.text().catch(() => "");
      res.write(
        JSON.stringify({
          error: `Upstream error ${upstream.status}: ${detail.slice(0, 200)}`,
        }) + "\n"
      );
      res.end();
      return;
    }

    const reader = upstream.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";

    const writeJson = (payload: object) =>
      !clientClosed && res.write(JSON.stringify(payload) + "\n");

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (clientClosed) break;
      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() ?? "";
      for (const line of lines) {
        const trimmed = line.trim();
        if (!trimmed.startsWith("data:")) continue;
        const payload = trimmed.slice(5).trim();
        if (payload === "[DONE]") break;
        try {
          const parsed = JSON.parse(payload);
          const content: unknown =
            parsed.choices?.[0]?.delta?.content ?? parsed.choices?.[0]?.text;
          if (typeof content === "string" && content.length > 0) {
            writeJson({ content });
          }
        } catch {
          // ignore malformed upstream lines
        }
      }
    }

    if (!clientClosed) {
      writeJson({ done: true });
    }
    res.end();
  } catch (err) {
    if (!clientClosed && !res.writableEnded) {
      res.write(
        JSON.stringify({
          error:
            err instanceof Error && err.name === "AbortError"
              ? "Request timed out. Please try again."
              : "Something went wrong while contacting the AI service.",
        }) + "\n"
      );
      res.end();
    }
  } finally {
    clearTimeout(timeout);
  }
}

export function createChatRouter(): express.Router {
  const router = express.Router();

  router.get("/health", (_req: Request, res: Response) => {
    json(res as unknown as ChatResponse, 200, {
      ok: true,
      configured: Boolean(apiKey),
      model: OPENAI_MODEL,
    });
  });

  router.post("/chat", (req: Request, res: Response) => {
    void handleChat(
      req as unknown as ChatRequest,
      res as unknown as ChatResponse
    ).catch(() => {
      const responseState = res as unknown as { headersSent: boolean };
      if (!responseState.headersSent) {
        json(res as unknown as ChatResponse, 500, {
          error: "Something went wrong.",
        });
      }
    });
  });

  return router;
}