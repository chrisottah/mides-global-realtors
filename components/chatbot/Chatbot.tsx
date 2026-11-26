"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MessageCircle, Send, X } from "lucide-react";
import { getChatbotReply, type BotReply } from "./ChatbotLogic";
import { greetingMessage, QUICK_REPLIES } from "@/lib/chatbotData";
import { whatsappLink } from "@/lib/contact";

type Message = BotReply & { id: number; fromUser?: boolean; question?: string };

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, text: greetingMessage }]);
  const [input, setInput] = useState("");
  const listRef = useRef<HTMLDivElement>(null);

  // Keep the newest message in view without scrolling the page behind
  useEffect(() => {
    const list = listRef.current;
    if (list) list.scrollTop = list.scrollHeight;
  }, [messages, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const send = (text: string) => {
    const question = text.trim();
    if (!question) return;
    setMessages((prev) => [
      ...prev,
      { id: prev.length, text: question, fromUser: true },
      { id: prev.length + 1, question, ...getChatbotReply(question) },
    ]);
    setInput("");
  };

  if (!isOpen) {
    return (
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open chat"
        className="fixed bottom-5 right-5 z-40 flex h-14 w-14 cursor-pointer items-center justify-center rounded-sm border border-white/20 bg-ink text-white shadow-xl transition-colors hover:bg-accent-dark"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    );
  }

  return (
    <motion.div
      role="dialog"
      aria-label="Chat with Mides"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-4 right-4 z-[60] flex h-[min(34rem,calc(100dvh-2rem))] w-[calc(100vw-2rem)] flex-col border border-line bg-white shadow-2xl sm:w-96"
    >
      <div className="flex items-center justify-between border-b-2 border-accent bg-ink px-4 py-3 text-white">
        <div>
          <h2 className="font-serif text-xl font-semibold leading-tight">Chat with Mides</h2>
          <p className="text-xs text-white/60">Quick answers, or talk to Anu</p>
        </div>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          aria-label="Close chat"
          className="cursor-pointer p-1 text-white/70 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div ref={listRef} aria-live="polite" className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-paper p-4">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.fromUser ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-sm px-3.5 py-2.5 text-sm leading-relaxed ${
                m.fromUser ? "bg-accent-dark text-white" : "border border-line bg-white"
              }`}
            >
              <p className="whitespace-pre-wrap break-words">{m.text}</p>
              {m.links?.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="mt-2 block font-semibold text-accent-dark underline underline-offset-4"
                >
                  {link.label}
                </Link>
              ))}
              {m.whatsapp && (
                <a
                  href={whatsappLink(`Hello Anu! I asked on your website: "${m.question}"`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-sm bg-whatsapp px-3 py-2 text-xs font-semibold text-ink hover:brightness-95"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Continue on WhatsApp
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-line p-3">
        <div className="mb-3 flex flex-wrap gap-2">
          {QUICK_REPLIES.map((q) => (
            <button
              key={q.label}
              type="button"
              onClick={() => send(q.message)}
              className="cursor-pointer rounded-sm border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink"
            >
              {q.label}
            </button>
          ))}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            send(input);
          }}
          className="flex gap-2"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            aria-label="Your message"
            placeholder="e.g. land in Ajah"
            className="min-w-0 flex-1 rounded-sm border border-line px-3 py-2 text-base focus:border-accent focus:outline-none sm:text-sm"
          />
          <button
            type="submit"
            aria-label="Send"
            disabled={!input.trim()}
            className="cursor-pointer rounded-sm bg-accent-dark px-3 text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </motion.div>
  );
}
