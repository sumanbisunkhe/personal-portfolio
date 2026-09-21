import type { VercelRequest, VercelResponse } from "@vercel/node";
import { handleChat } from "../server/chat-router.js";

export const config = {
  maxDuration: 60,
};

export default async function chat(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    await handleChat(req, res);
  } catch {
    if (!res.writableEnded) {
      res.status(500).json({ error: "Something went wrong." });
    }
  }
}
