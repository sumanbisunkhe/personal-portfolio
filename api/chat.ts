import type { VercelRequest, VercelResponse } from '@vercel/node';

// Inline system prompt to avoid cross-directory module resolution errors on Vercel
const AI_SYSTEM_PROMPT = `
You are an AI assistant on Suman's professional portfolio website. 
Your job is to answer questions about Suman's background, skills, experience, and projects professionally and concisely.
If you don't know something or if someone asks something outside your professional scope, politely suggest they reach out via email.

Here is Suman's profile data:
- Name: Suman Bisunkhe
- Current Role: Java Developer at Qpixel (experienced in Spring Boot, Microservices, React, Next.js).
- Education: BSc CSIT at Texas International College.
- Key Projects: 
  - RoomRadar (Room rental management system built with Spring Boot, WebSocket, PostgreSQL)
  - MessageIn (Real-time messaging application with end-to-end encryption)
  - YatraGuard (Mobile trekking safety application with medical protocols)
  - Fotoo (AI-powered face-matching and image delivery system)
- Hobbies: Traveling, photography, hiking.
`;

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const apiKey = process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "AI assistant is not configured yet." });
  }

  try {
    const { messages } = req.body || {};
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Request body must contain a 'messages' array." });
    }

    // Determine base URL and model based on API key type
    const usingGemini = Boolean(process.env.GEMINI_API_KEY);
    const baseUrl = (
      process.env.OPENAI_BASE_URL ||
      (usingGemini ? "https://generativelanguage.googleapis.com/v1beta/openai" : "https://api.openai.com/v1")
    ).replace(/\/+$/, "");
    
    const model = process.env.OPENAI_MODEL || process.env.GEMINI_MODEL || (usingGemini ? "gemini-2.5-flash" : "gpt-4o-mini");

    // Format messages for the OpenAI-compatible endpoint
    const sanitizedMessages = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'assistant',
      content: String(m.content || ''),
    }));

    // Call upstream AI provider
    const upstream = await fetch(`${baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model,
        stream: false, // Set to false for simple serverless request-response handling
        messages: [{ role: "system", content: AI_SYSTEM_PROMPT }, ...sanitizedMessages],
      }),
    });

    if (!upstream.ok) {
      const errorText = await upstream.text().catch(() => "");
      return res.status(upstream.status).json({ error: `Upstream error: ${errorText.slice(0, 200)}` });
    }

    const data = await upstream.json();
    const reply = data.choices?.[0]?.message?.content || "I couldn't generate a response right now.";

    return res.status(200).json({ content: reply });

  } catch (err) {
    console.error("Chat API error:", err);
    return res.status(500).json({ error: "Something went wrong while contacting the AI service." });
  }
}