import {
  Bot,
  LoaderCircle,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { quickPrompts } from "../data/portfolio.js";

const configuredApiUrl = import.meta.env.VITE_API_URL?.trim().replace(
  /\/+$/,
  "",
);
const chatEndpoint = configuredApiUrl
  ? `${configuredApiUrl}/api/chat`
  : "/api/chat";
const maxMessageLength = 1000;
const maxHistoryLength = 8;

const welcomeMessage = {
  role: "assistant",
  content:
    "Hi! I’m Molla’s portfolio assistant. Ask me about his background, projects, skills, or how to get in touch.",
  isWelcome: true,
};

function getConversationHistory(messages) {
  const history = [];
  let pendingUserMessage;

  for (const item of messages) {
    if (item.isWelcome || item.isError) continue;

    if (item.role === "user") {
      pendingUserMessage = item;
    } else if (item.role === "assistant" && pendingUserMessage) {
      history.push(
        {
          role: "user",
          content: pendingUserMessage.content.slice(0, maxMessageLength),
        },
        {
          role: "assistant",
          content: item.content.slice(0, maxMessageLength),
        },
      );
      pendingUserMessage = undefined;
    }
  }

  return history.slice(-maxHistoryLength);
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([welcomeMessage]);
  const [draft, setDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const conversationRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  useEffect(() => {
    const conversation = conversationRef.current;
    if (conversation) {
      conversation.scrollTop = conversation.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  async function sendMessage(value = draft) {
    const message = value.trim();
    if (!message || loading) return;

    const history = getConversationHistory(messages);
    setMessages((current) => [...current, { role: "user", content: message }]);
    setDraft("");
    setLoading(true);

    try {
      const response = await fetch(chatEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, history }),
      });
      if (!response.headers.get("content-type")?.includes("application/json")) {
        const errorMessage = response.ok
          ? "The portfolio assistant API returned an unexpected non-JSON response."
          : `The portfolio assistant API returned HTTP ${response.status}. Check the backend logs and try again.`;
        throw new Error(errorMessage);
      }
      const data = await response.json();
      if (!response.ok) {
        throw new Error(
          data.error || "The assistant is temporarily unavailable.",
        );
      }
      if (typeof data.reply !== "string" || !data.reply.trim()) {
        throw new Error("The assistant returned an empty response.");
      }
      setMessages((current) => [
        ...current,
        { role: "assistant", content: data.reply },
      ]);
    } catch (error) {
      console.error("Portfolio assistant request failed:", error);
      let errorMessage = error.message;
      if (error instanceof TypeError) {
        errorMessage = import.meta.env.DEV
          ? "I can’t reach the portfolio assistant API. Confirm the backend is running at http://localhost:5000 and try again."
          : "The portfolio assistant is temporarily unavailable. Please try again later or email Molla at derbewmolla14@gmail.com.";
      }
      setMessages((current) => [
        ...current,
        { role: "assistant", content: errorMessage, isError: true },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    sendMessage();
  }

  return (
    <>
      {open && (
        <section
          id="assistant-widget"
          aria-label="Chat with Molla's portfolio assistant"
          aria-modal="false"
          className="fixed bottom-24 right-4 z-50 flex h-[min(650px,calc(100dvh-8rem))] w-[calc(100vw-2rem)] max-w-[410px] flex-col overflow-hidden rounded-[1.6rem] border border-white/70 bg-white/95 shadow-[0_24px_80px_rgba(8,30,63,0.24)] backdrop-blur-2xl sm:bottom-28 sm:right-6"
          role="dialog"
        >
          <div className="flex items-center justify-between bg-ink px-5 py-4 text-white">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-2xl bg-gold text-ink">
                <Bot size={21} />
              </span>
              <div>
                <p className="text-sm font-bold">Molla&apos;s assistant</p>
                <p className="mt-0.5 flex items-center gap-1.5 text-[11px] text-white/65">
                  <span className="size-1.5 rounded-full bg-emerald-400" />
                  Portfolio guide
                </p>
              </div>
            </div>
            <button
              className="grid size-9 place-items-center rounded-full text-white/75 transition hover:bg-white/10 hover:text-white"
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
            >
              <X size={19} />
            </button>
          </div>

          <div
            className="flex-1 space-y-4 overflow-y-auto bg-paper/75 px-4 py-5"
            ref={conversationRef}
            aria-live="polite"
            aria-relevant="additions text"
          >
            {messages.map((item, index) => (
              <div
                key={`${item.role}-${index}`}
                className={`flex ${
                  item.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <p
                  className={`max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6 ${
                    item.role === "user"
                      ? "rounded-br-md bg-ink text-white"
                      : "rounded-bl-md border border-line bg-white text-ink shadow-sm"
                  }`}
                >
                  {item.content}
                </p>
              </div>
            ))}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {quickPrompts.map((prompt) => (
                  <button
                    className="rounded-full border border-line bg-white px-3 py-2 text-left text-[11px] font-semibold text-ink transition hover:border-gold hover:bg-gold/20"
                    key={prompt}
                    type="button"
                    onClick={() => sendMessage(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
            {loading && (
              <div className="flex items-center gap-2 text-xs text-copy">
                <LoaderCircle className="animate-spin" size={15} />
                Putting together a reply…
              </div>
            )}
          </div>

          <form
            className="border-t border-line bg-white p-3"
            onSubmit={handleSubmit}
          >
            <label className="sr-only" htmlFor="assistant-message">
              Ask a question about Molla
            </label>
            <div className="flex items-center gap-2 rounded-full border border-line bg-paper p-1.5 pl-4 transition focus-within:border-blue focus-within:ring-4 focus-within:ring-blue/10">
              <input
                ref={inputRef}
                id="assistant-message"
                className="min-w-0 flex-1 bg-transparent py-2 text-sm text-ink outline-none placeholder:text-copy/65"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Ask about Molla’s work…"
                maxLength={1000}
                disabled={loading}
              />
              <button
                className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-white transition hover:bg-blue disabled:cursor-not-allowed disabled:opacity-40"
                type="submit"
                aria-label="Send message"
                disabled={loading || !draft.trim()}
              >
                <Send size={16} />
              </button>
            </div>
            <p className="mt-2 text-center text-[10px] text-copy/75">
              <Sparkles className="mr-1 inline-block" size={11} />
              Answers are based on Molla&apos;s portfolio
            </p>
          </form>
        </section>
      )}

      <button
        className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-ink px-4 py-3.5 text-white shadow-[0_10px_35px_rgba(8,30,63,0.3)] transition hover:-translate-y-1 hover:bg-blue focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue sm:bottom-7 sm:right-7 sm:px-5"
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={open}
        aria-controls={open ? "assistant-widget" : undefined}
      >
        {open ? <X size={19} /> : <MessageCircle size={19} />}
        <span className="text-sm font-bold">
          {open ? "Close chat" : "Ask AI"}
        </span>
      </button>
    </>
  );
}
