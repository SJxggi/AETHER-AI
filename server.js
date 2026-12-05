import "dotenv/config";
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import OpenAI from "openai";

const app = express();
const PORT = process.env.PORT || 3000;
const API_KEY = process.env.OPENAI_API_KEY;
const MODEL = process.env.OPENAI_MODEL || "gpt-5.5";
const FRONTEND_ORIGIN = process.env.FRONTEND_ORIGIN || "http://localhost:5500";

app.use(helmet());
app.use(cors({
  origin: (origin, callback) => {
    // Allow local tools with no Origin header; deployed sites must match the configured origin.
    if (!origin || origin === FRONTEND_ORIGIN) return callback(null, true);
    return callback(new Error("Origin not allowed by AETHER AI backend."));
  }
}));
app.use(express.json({ limit: "40kb" }));
app.use("/api/", rateLimit({ windowMs: 60_000, limit: 20, standardHeaders: true, legacyHeaders: false }));

const client = API_KEY ? new OpenAI({ apiKey: API_KEY }) : null;

app.get("/", (_req, res) => res.json({ name: "AETHER AI API", status: "online" }));
app.get("/health", (_req, res) => res.json({ ok: true, configured: Boolean(client) }));

app.post("/api/chat", async (req, res) => {
  if (!client) return res.status(503).json({ error: "The AI service is not configured yet. Add OPENAI_API_KEY to the backend environment." });

  const messages = req.body?.messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 16) {
    return res.status(400).json({ error: "Send between 1 and 16 conversation messages." });
  }

  const safeMessages = [];
  for (const message of messages) {
    if (!message || !["user", "assistant"].includes(message.role) ||
        typeof message.content !== "string" || !message.content.trim() ||
        message.content.length > 6000) {
      return res.status(400).json({ error: "A message is invalid or too long." });
    }
    safeMessages.push({ role: message.role, content: message.content.trim() });
  }
  if (safeMessages[safeMessages.length - 1].role !== "user") {
    return res.status(400).json({ error: "The last message must be from the user." });
  }

  try {
    const response = await client.responses.create({
      model: MODEL,
      instructions: "You are AETHER, a helpful, thoughtful AI assistant. Be accurate, clear, kind, and concise. Explain difficult topics step by step when useful. If uncertain, say so. Do not claim to have performed actions you cannot perform.",
      input: safeMessages
    });
    return res.json({ reply: response.output_text || "I couldn't produce a text response. Please try again." });
  } catch (error) {
    console.error("OpenAI request failed:", error?.status || error?.message || "Unknown error");
    if (error?.status === 401) return res.status(502).json({ error: "The backend API key was rejected. Check the server environment settings." });
    if (error?.status === 429) return res.status(429).json({ error: "The AI service is busy or its usage limit has been reached. Try again later." });
    return res.status(502).json({ error: "The AI provider could not complete the request. Check the backend logs and model configuration." });
  }
});

app.listen(PORT, () => console.log(`AETHER AI backend listening on port ${PORT}`));
