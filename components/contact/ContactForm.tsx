"use client";

import { useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

const fieldClass =
  "mt-2 w-full border border-line bg-white px-4 py-3 text-sm outline-none transition-colors focus:border-accent";
const labelClass = "block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted";

export default function ContactForm({ defaultMessage = "" }: { defaultMessage?: string }) {
  const [form, setForm] = useState({ name: "", phone: "", message: defaultMessage });

  // There is no mail server behind this form: it opens WhatsApp with the message ready to send
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hello Anu! My name is ${form.name}. ${form.message} My phone number is ${form.phone}.`;
    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <label className="block">
        <span className={labelClass}>Name</span>
        <input
          type="text"
          autoComplete="name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className={fieldClass}
          required
        />
      </label>

      <label className="block">
        <span className={labelClass}>Phone</span>
        <input
          type="tel"
          autoComplete="tel"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
          className={fieldClass}
          required
        />
      </label>

      <label className="block">
        <span className={labelClass}>Message</span>
        <textarea
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className={fieldClass}
          required
        />
      </label>

      <button type="submit" className="btn btn-primary w-full">
        <MessageCircle className="h-4 w-4" />
        Send via WhatsApp
      </button>
      <p className="text-center text-xs text-muted">
        This opens WhatsApp with your message ready to send.
      </p>
    </form>
  );
}
