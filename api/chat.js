import { SYSTEM_PROMPT } from "./systemPrompt.js";

const MAX_MESSAGES = 8;
const MAX_CONTENT_LENGTH = 500;
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 20;

const rateLimitStore = new Map();

function getClientIp(req) {
  const forwarded = req.headers?.["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim()) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = req.headers?.["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now - entry.windowStart >= RATE_LIMIT_WINDOW_MS) {
    rateLimitStore.set(ip, { windowStart: now, count: 1 });
    return { allowed: true };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return { allowed: false };
  }

  entry.count += 1;
  return { allowed: true };
}

function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return "Invalid messages array: expected 1 to 8 messages.";
  }

  for (const item of messages) {
    if (!item || typeof item !== "object") {
      return "Each message must be an object.";
    }
    if (item.role !== "user" && item.role !== "assistant") {
      return "Invalid message role: only 'user' and 'assistant' are allowed.";
    }
    if (typeof item.content !== "string") {
      return "Message content must be a string.";
    }
    const trimmed = item.content.trim();
    if (!trimmed || item.content.length > MAX_CONTENT_LENGTH) {
      return "Message content must be between 1 and 500 characters.";
    }
  }

  return null;
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const clientIp = getClientIp(req);
  if (!checkRateLimit(clientIp).allowed) {
    return res.status(429).json({
      error: "Trop de requêtes pour le moment. Veuillez réessayer dans un moment.",
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ error: "Invalid JSON body." });
    }
  }

  if (!body || typeof body !== "object") {
    return res.status(400).json({ error: "Invalid request payload." });
  }

  const validationError = validateMessages(body.messages);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return res.status(500).json({
      error: "Assistant service is not configured.",
    });
  }

  const model = process.env.ANTHROPIC_MODEL || "claude-haiku-5-5";
  const sanitizedMessages = body.messages.map((msg) => ({
    role: msg.role,
    content: msg.content.trim(),
  }));

  try {
    const upstream = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model,
        max_tokens: 400,
        system: SYSTEM_PROMPT,
        messages: sanitizedMessages,
      }),
    });

    if (!upstream.ok) {
      return res.status(502).json({
        error: "Assistant temporarily unavailable. Please try again shortly.",
      });
    }

    const data = await upstream.json();
    const text = Array.isArray(data?.content)
      ? data.content
          .filter((block) => block?.type === "text" && typeof block.text === "string")
          .map((block) => block.text)
          .join("\n")
          .trim()
      : "";

    if (!text) {
      return res.status(502).json({
        error: "Assistant returned an empty response.",
      });
    }

    return res.status(200).json({ reply: text });
  } catch {
    return res.status(500).json({
      error: "Unable to reach the assistant right now.",
    });
  }
}
