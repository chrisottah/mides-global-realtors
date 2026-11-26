"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/contact";

/** How long to wait (ms) before the offer appears. Scrolling past half the page also triggers it. */
const POPUP_DELAY_MS = 15000;

export default function Popup() {
  const [isOpen, setIsOpen] = useState(false);

  // Show once per browser session: after a delay, or when the visitor scrolls halfway down
  useEffect(() => {
    try {
      if (sessionStorage.getItem("popupShown")) return;
    } catch {
      // storage blocked: just continue
    }

    let done = false;

    const cleanup = () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };

    const show = () => {
      if (done) return;
      done = true;
      setIsOpen(true);
      try {
        sessionStorage.setItem("popupShown", "true");
      } catch {
        // ignore
      }
      cleanup();
    };

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.5) show();
    };

    const timer = setTimeout(show, POPUP_DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    return cleanup;
  }, []);

  // Escape closes it
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-50 bg-ink/60"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="popup-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-1/2 z-50 w-[92%] max-w-md -translate-x-1/2 -translate-y-1/2"
          >
            <div className="relative border-t-2 border-accent bg-white p-8 text-center shadow-2xl md:p-10">
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="absolute right-4 top-4 p-1 text-muted transition-colors hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="eyebrow">Limited offer</p>
              <h3 id="popup-title" className="mt-3 font-serif text-4xl font-semibold leading-tight">
                Free property consultation
              </h3>
              <p className="mt-4 leading-relaxed text-muted">
                Get a free consultation with Anu and discover your dream property today.
              </p>

              <p className="mt-6 border border-line bg-sand px-4 py-3 text-sm">
                <span className="font-semibold text-accent-dark">Free site inspection</span> for the
                first 10 clients
              </p>

              <a
                href={whatsappLink("Hi Anu! I saw your free consultation offer and I'm interested!")}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
                className="btn mt-7 w-full bg-whatsapp text-ink hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                Claim your free offer
              </a>

              <p className="mt-4 text-xs text-muted">
                No obligation. Just expert advice on finding your perfect home.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
