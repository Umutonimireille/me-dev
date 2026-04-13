"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

// Quick Q&A about Mireille — edit answers here to keep them current
const QA: { q: string; a: string }[] = [
  {
    q: "Who are you?",
    a: "I'm Mireille Umutoni a full-stack software engineer based in Rwanda with 4+ years building production systems across civic tech, healthcare, and enterprise platforms.",
  },
  {
    q: "What's your tech stack?",
    a: "Backend: Java (Spring Boot) and Node.js (NestJS). Frontend: React, Next.js, React Native. Databases: PostgreSQL, MongoDB, MySQL. DevOps: Docker, Kubernetes, GitHub Actions.",
  },
  {
    q: "What have you built?",
    a: "A citizen incident reporting system and police case management tool (Pivot Access), telemedicine platform with video calls (D-Treat), and secure health data backends for Rwanda Ministry of Health.",
  },
  {
    q: "Are you available for work?",
    a: "Yes! I'm currently open to full-time roles and remote contract work. I'm based in Rwanda but open to international opportunities. Reach me at mireilleumutoni05@gmail.com.",
  },
  {
    q: "What's your strongest skill?",
    a: "Backend architecture — especially designing secure, scalable systems with Java/Spring Boot and NestJS. I'm strong in OAuth2/JWT auth, database design, and API development.",
  },
  {
    q: "Where has she worked?",
    a: "Pivot Access (2024–present), Rwanda Ministry of Health (2023–2024), D-Treat (2023–2024), Netmart (2022–2023), Last Version Technology (2022). All based in Rwanda.",
  },
  {
    q: "How do I contact her?",
    a: "Email: mireilleumutoni05@gmail.com\nGitHub: github.com/Umutonimireille\nLinkedIn: linkedin.com/in/umutoni-mireille-9225b722b",
  },
];

interface Message {
  from: "bot" | "user";
  text: string;
}

const GREETING: Message = {
  from: "bot",
  text: "Hi! I'm a quick guide to Mireille's portfolio. Pick a question below or type your own.",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open]);

  function addBotReply(text: string) {
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { from: "bot", text }]);
      setTyping(false);
    }, 600);
  }

  function handleQuestion(q: string, a: string) {
    setMessages((m) => [...m, { from: "user", text: q }]);
    addBotReply(a);
  }

  function handleSend(e?: React.FormEvent) {
    e?.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput("");
    setMessages((m) => [...m, { from: "user", text: trimmed }]);

    // Simple keyword matching against Q&A
    const lower = trimmed.toLowerCase();
    const match = QA.find(({ q }) =>
      q.toLowerCase().split(" ").some((word) => word.length > 3 && lower.includes(word))
    );

    if (match) {
      addBotReply(match.a);
    } else {
      addBotReply(
        "I'm not sure about that  feel free to email Mireille directly at mireilleumutoni05@gmail.com, or browse the sections above for details!"
      );
    }
  }

  return (
    <>
      {/* Floating toggle button */}
      <motion.button
        onClick={() => setOpen((v) => !v)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        aria-label={open ? "Close assistant" : "Open assistant"}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-indigo-600 shadow-lg shadow-indigo-900/40 flex items-center justify-center text-white transition-colors hover:bg-indigo-500"
      >
        <AnimatePresence mode="wait" initial={false}>
          {open ? (
            <motion.span
              key="close"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span
              key="open"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.15 }}
            >
              <MessageCircle size={22} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 16 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-24 right-6 z-50 w-[340px] sm:w-[380px] max-h-[520px] flex flex-col rounded-2xl overflow-hidden"
            style={{
              background: "rgba(13, 17, 38, 0.97)",
              border: "1px solid rgba(99, 102, 241, 0.25)",
              boxShadow: "0 24px 60px rgba(0,0,0,0.6), 0 0 30px rgba(99,102,241,0.08)",
              backdropFilter: "blur(20px)",
            }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800/80 shrink-0">
              <div className="w-8 h-8 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center">
                <Bot size={15} className="text-indigo-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-100">Quick Guide</p>
                <p className="text-xs text-slate-500">Ask me about Mireille</p>
              </div>
              <div className="ml-auto flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-xs text-slate-500">Active</span>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex gap-2.5 ${msg.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.from === "bot" && (
                    <div className="w-6 h-6 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Bot size={12} className="text-indigo-400" />
                    </div>
                  )}
                  <div
                    className={`max-w-[80%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                      msg.from === "user"
                        ? "bg-indigo-600 text-white rounded-br-sm"
                        : "bg-slate-800/80 text-slate-200 rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                  {msg.from === "user" && (
                    <div className="w-6 h-6 rounded-full bg-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                      <User size={12} className="text-slate-400" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex gap-2.5 justify-start">
                  <div className="w-6 h-6 rounded-full bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center shrink-0">
                    <Bot size={12} className="text-indigo-400" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-slate-800/80 flex items-center gap-1">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-1.5 h-1.5 rounded-full bg-slate-500"
                        style={{ animation: `typingDot 1.2s ease-in-out ${i * 0.2}s infinite` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Scrollable questions strip */}
            <div className="px-4 py-2 border-t border-slate-800/80 shrink-0">
              <p className="text-[10px] text-slate-600 mb-1.5 uppercase tracking-wide">Suggested questions</p>
              <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
                {QA.map(({ q, a }) => (
                  <button
                    key={q}
                    onClick={() => handleQuestion(q, a)}
                    className="px-3 py-1.5 text-xs rounded-full bg-slate-800 border border-slate-700 text-slate-300 hover:border-indigo-500/50 hover:text-indigo-300 transition-colors whitespace-nowrap shrink-0"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>

            {/* Input */}
            <form
              onSubmit={handleSend}
              className="px-4 py-3 border-t border-slate-800/80 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything…"
                className="flex-1 bg-slate-800/60 border border-slate-700/60 rounded-lg px-3.5 py-2 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-indigo-500/40 transition-colors"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-9 h-9 rounded-lg bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 flex items-center justify-center text-white transition-colors"
                aria-label="Send"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Typing dot keyframes */}
      <style>{`
        @keyframes typingDot {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.4; }
          30% { transform: translateY(-4px); opacity: 1; }
        }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </>
  );
}
