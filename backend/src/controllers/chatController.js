import { GoogleGenAI } from "@google/genai";
import profileContext from "../data/profileContext.js";

const maxMessageLength = 1000;
const maxHistoryLength = 8;

function normalizeHistory(history) {
  if (history === undefined) return [];
  if (!Array.isArray(history)) {
    console.warn("Ignoring malformed portfolio assistant conversation history.");
    return [];
  }

  const validHistory = history.filter(
    (item) =>
      item &&
      (item.role === "user" || item.role === "assistant") &&
      typeof item.content === "string" &&
      item.content.trim().length > 0,
  );
  if (validHistory.length !== history.length) {
    console.warn("Ignoring malformed portfolio assistant history entries.");
  }

  const recentHistory = validHistory.slice(-maxHistoryLength);
  if (recentHistory.length !== validHistory.length) {
    console.warn("Trimming portfolio assistant history to the most recent entries.");
  }

  return recentHistory.map(({ role, content }) => {
    const trimmedContent = content.trim();
    if (trimmedContent.length > maxMessageLength) {
      console.warn("Truncating an oversized portfolio assistant history entry.");
    }
    return {
      role,
      content: trimmedContent.slice(0, maxMessageLength),
    };
  });
}

export async function postChat(req, res) {
  const { message, history } = req.body ?? {};

  if (
    typeof message !== "string" ||
    message.trim().length === 0 ||
    message.length > maxMessageLength
  ) {
    return res.status(400).json({
      error: "Send a non-empty message of up to 1000 characters.",
    });
  }

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({
      error:
        "The AI assistant needs a Gemini API key. Set GEMINI_API_KEY in backend/.env, then restart the backend.",
    });
  }

  const contents = normalizeHistory(history).map(({ role, content }) => ({
    role: role === "assistant" ? "model" : "user",
    parts: [{ text: content.trim() }],
  }));
  contents.push({ role: "user", parts: [{ text: message.trim() }] });

  let response;
  try {
    const ai = new GoogleGenAI({ apiKey });
    response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL?.trim() || "gemini-3.8-flash",
      contents,
      config: {
        systemInstruction: profileContext,
        temperature: 0.3,
        maxOutputTokens: 900,
      },
    });
  } catch (error) {
    const providerMessage = String(error.message || "").toLowerCase();
    const embeddedStatus = providerMessage.match(/"code"\s*:\s*(\d{3})/)?.[1];
    const status = [error.status, error.code, embeddedStatus]
      .map(Number)
      .find(Number.isFinite);
    console.error("Gemini request failed:", error.message);
    if (
      status === 429 ||
      providerMessage.includes("resource_exhausted") ||
      providerMessage.includes("quota")
    ) {
      return res.status(503).json({
        error:
          "Gemini API quota is currently unavailable. Check your Google AI Studio project quota and billing, then try again.",
      });
    }
    if (
      status === 401 ||
      status === 403 ||
      providerMessage.includes("api key not valid") ||
      providerMessage.includes("invalid api key")
    ) {
      return res.status(502).json({
        error:
          "Gemini rejected the configured API key. Check GEMINI_API_KEY in backend/.env and restart the backend.",
      });
    }
    if (status >= 500) {
      return res.status(503).json({
        error:
          "Gemini is temporarily unavailable. Check your connection and try again shortly.",
      });
    }
    return res.status(502).json({
      error:
        "Gemini could not complete the request. Check the backend connection and GEMINI_MODEL setting, then try again.",
    });
  }

  const reply = response.text;
  if (typeof reply !== "string" || reply.trim().length === 0) {
    console.error("Gemini returned no assistant message.");
    return res.status(502).json({
      error: "The assistant returned an empty response. Please try again.",
    });
  }

  return res.json({ reply: reply.trim() });
}

