import React, { useState, useRef, useEffect } from "react";
import { Send, Sparkles, X } from "lucide-react";
import { getSessionId } from "../../utils/session";
import { sendChatMessageStream } from "../../services/chatApi";

const QUICK_PROMPTS = [
  "Tell me about HomelyHub",
  "What are Asfa's skills?",
  "Education & CGPA",
  "Internships & Achievements",
];

function Chatbot() {
  const [sessionId] = useState(() => getSessionId());
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hi! I'm AIRA, Asfa Hana's AI portfolio assistant. Ask me anything about her education, technical skills, projects, internships, or achievements.",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasReceivedChunk, setHasReceivedChunk] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  const messagesEndRef = useRef(null);
  const dialogRef = useRef(null);
  const messagesRef = useRef(null);

  function openChat() {
    setIsMounted(true);
    setIsOpen(true);
  }

  function closeChat() {
    setIsOpen(false);
  }

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isMounted || !dialog) return undefined;

    function handleWheel(e) {
      e.stopPropagation();
      const scroller = messagesRef.current;
      if (!scroller || !scroller.contains(e.target)) {
        e.preventDefault();
        return;
      }
      const atTop = scroller.scrollTop <= 0 && e.deltaY < 0;
      const atBottom =
        scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1 &&
        e.deltaY > 0;
      if (atTop || atBottom) e.preventDefault();
    }

    dialog.addEventListener("wheel", handleWheel, { passive: false });
    return () => dialog.removeEventListener("wheel", handleWheel);
  }, [isMounted]);

  async function submitQuestion(questionText) {
    const userMessage = questionText.trim();
    if (!userMessage || loading) return;

    setMessages((prev) => [
      ...prev,
      { role: "user", content: userMessage },
      { role: "assistant", content: "" },
    ]);

    setInput("");
    setLoading(true);
    setHasReceivedChunk(false);
    setConnectionStatus("connecting");

    try {
      await sendChatMessageStream(
        sessionId,
        userMessage,
        (chunk) => {
          setHasReceivedChunk(true);
          setMessages((prev) => {
            const updated = [...prev];
            const lastIdx = updated.length - 1;
            updated[lastIdx] = {
              ...updated[lastIdx],
              content: updated[lastIdx].content + chunk,
            };
            return updated;
          });
        },
        (status) => setConnectionStatus(status)
      );
    } catch (error) {
      console.error("AIRA chatbot error:", error);
      setMessages((prev) => {
        const updated = [...prev];
        const lastIdx = updated.length - 1;
        updated[lastIdx] = {
          ...updated[lastIdx],
          content:
            updated[lastIdx].content ||
            "Sorry, something went wrong. Please try asking again.",
        };
        return updated;
      });
    } finally {
      setLoading(false);
      setHasReceivedChunk(false);
      setConnectionStatus("");
    }
  }

  function handleSendMessage(e) {
    e.preventDefault();
    submitQuestion(input);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6 font-outfit">
      {isMounted && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-label="Chat with AIRA, Asfa Hana's AI portfolio assistant"
          onAnimationEnd={(e) => {
            if (e.target !== e.currentTarget) return;
            if (!isOpen) setIsMounted(false);
          }}
          className={`flex h-[32rem] max-h-[calc(100vh-7rem)] w-[calc(100vw-2.5rem)] max-w-[26rem] flex-col overflow-hidden rounded-2xl border border-[#806C79]/55 bg-[#16131F]/90 backdrop-blur-2xl text-white shadow-[0_24px_64px_rgba(0,0,0,0.65)] ${
            isOpen ? "chat-in" : "chat-out pointer-events-none"
          }`}
        >
          {/* Header */}
          <div className="flex items-center gap-3 border-b border-[#806C79]/40 bg-[#4A3F4B]/45 px-4 py-3.5">
            <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0D9E4] text-[#16131F] font-bebas text-lg">
              <Sparkles className="w-5 h-5" />
              <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#16131F] bg-[#C1A0AC]" />
            </div>

            <div className="min-w-0 flex-1">
              <h2 className="text-base font-bold leading-tight text-white">
                AIRA <span className="text-[#F0D9E4] font-normal text-xs">• Asfa AI</span>
              </h2>
              <p className="truncate text-xs text-[#C1A0AC]">
                Ask about skills, projects, education &amp; experience
              </p>
            </div>

            <button
              type="button"
              onClick={closeChat}
              aria-label="Close AIRA chat"
              className="rounded-lg p-2 text-[#C1A0AC] transition hover:bg-[#4A3F4B] hover:text-[#F0D9E4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D9E4] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={messagesRef}
            data-lenis-prevent
            className="flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-4 py-4"
          >
            {messages.map((message, index) => {
              const isLast = index === messages.length - 1;
              const isWaiting =
                isLast &&
                message.role === "assistant" &&
                !message.content &&
                loading &&
                !hasReceivedChunk;

              if (message.role === "assistant" && !message.content && !isWaiting) {
                return null;
              }

              return (
                <div
                  key={index}
                  className={`flex ${
                    message.role === "user" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-[88%] whitespace-pre-wrap break-words px-4 py-2.5 text-sm leading-relaxed ${
                      message.role === "user"
                        ? "rounded-2xl rounded-br-sm bg-[#F0D9E4] font-medium text-[#16131F]"
                        : "rounded-2xl rounded-bl-sm border border-[#806C79]/45 bg-[#4A3F4B]/45 text-white"
                    }`}
                  >
                    {isWaiting ? (
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#F0D9E4] animate-pulse" />
                        <span className="text-xs text-[#C1A0AC]">
                          {connectionStatus === "connecting"
                            ? "Connecting with AIRA..."
                            : "AIRA is thinking..."}
                        </span>
                      </div>
                    ) : (
                      message.content
                    )}
                  </div>
                </div>
              );
            })}

            {/* Quick suggestion chips */}
            {messages.length <= 2 && !loading && (
              <div className="flex flex-wrap gap-1.5 pt-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => submitQuestion(prompt)}
                    className="px-2.5 py-1 rounded-full text-[11px] bg-[#16131F] border border-[#806C79]/50 text-[#F0D9E4] hover:bg-[#F0D9E4] hover:text-[#16131F] transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-2 border-t border-[#806C79]/40 bg-[#4A3F4B]/30 p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask AIRA about Asfa..."
              disabled={loading}
              aria-label="Message AIRA"
              className="min-w-0 flex-1 rounded-xl border border-[#806C79]/50 bg-[#16131F] px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-[#806C79] focus:border-[#F0D9E4] disabled:opacity-60"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F0D9E4] text-[#16131F] transition hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-40 cursor-pointer"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Launcher */}
      <button
        type="button"
        onClick={() => (isOpen ? closeChat() : openChat())}
        aria-label={isOpen ? "Close AIRA chat" : "Open AIRA chat"}
        aria-expanded={isOpen}
        className="group flex items-center gap-2 rounded-full bg-[#F0D9E4] px-5 py-3.5 font-bold text-[#16131F] shadow-[0_0_24px_rgba(240,217,228,0.3)] transition hover:scale-105 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white cursor-pointer"
      >
        {isOpen ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
        <span className="text-sm">{isOpen ? "Close" : "Ask AIRA"}</span>
      </button>

      <style>{`
        @keyframes chatIn {
          from { opacity: 0; transform: translateY(12px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes chatOut {
          from { opacity: 1; transform: translateY(0) scale(1); }
          to   { opacity: 0; transform: translateY(12px) scale(0.97); }
        }
        .chat-in  { transform-origin: bottom right; animation: chatIn 0.2s ease-out both; }
        .chat-out { transform-origin: bottom right; animation: chatOut 0.18s ease-in forwards; }
        @media (prefers-reduced-motion: reduce) {
          .chat-in, .chat-out { animation-duration: 0.01ms; }
        }
      `}</style>
    </div>
  );
}

export default Chatbot;
