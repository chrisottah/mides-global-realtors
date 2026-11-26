"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Phone, ArrowUpRight } from "lucide-react";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Properties" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const PHONE_DISPLAY = "0903 358 1493";
const PHONE_HREF = "tel:+2349033581493";

type NavbarProps = {
  /**
   * "transparent" floats over a dark hero and turns solid once you scroll (homepage).
   * "solid" is always a light bar (every other page).
   */
  variant?: "transparent" | "solid";
};

export default function Navbar({ variant = "solid" }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and allow Escape to close while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const overlay = variant === "transparent" && !scrolled;
  const light = overlay || isOpen; // white text on a dark background

  const headerStyle = isOpen
    ? "bg-transparent"
    : overlay
      ? "bg-linear-to-b from-ink/70 to-transparent"
      : "border-b border-line bg-paper/95 backdrop-blur";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${headerStyle} ${
          light ? "text-white" : "text-ink"
        }`}
      >
        <div
          className={`wrap flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3"
            aria-label="Mides Global Realtors home"
          >
            <span className="flex h-11 w-11 items-center justify-center bg-white p-0.5 ring-1 ring-black/5">
              <Image
                src="/images/logo.jpg"
                alt=""
                width={40}
                height={40}
                className="object-contain"
                priority
              />
            </span>
            <span className="leading-none">
              <span className="block font-serif text-2xl font-semibold tracking-wide">
                MIDES{" "}
                <span className={light ? "text-accent-light" : "text-accent"}>GLOBAL</span>
              </span>
              <span
                className={`mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.35em] ${
                  light ? "text-white/70" : "text-muted"
                }`}
              >
                Realtors
              </span>
            </span>
          </Link>

          {/* Desktop navigation */}
          <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
            {navLinks.map(({ href, label }) => {
              const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`border-b-2 py-1 text-[0.75rem] font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active ? "border-accent" : "border-transparent hover:border-accent-light"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className={`btn px-5 py-2.5 ${overlay ? "btn-outline-light" : "btn-accent"}`}
            >
              Enquire
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="-mr-2 p-2 lg:hidden"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-ink px-6 pb-10 pt-28 text-white lg:hidden"
          >
            <nav className="flex flex-col" aria-label="Mobile">
              {navLinks.map(({ href, label }, i) => (
                <motion.div
                  key={href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.4 }}
                >
                  <Link
                    href={href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between border-b border-white/10 py-5 font-serif text-4xl font-semibold"
                  >
                    {label}
                    <ArrowUpRight className="h-6 w-6 text-accent-light" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="space-y-3 text-sm text-white/70">
              <a href={PHONE_HREF} className="flex items-center gap-2 text-base text-white">
                <Phone className="h-4 w-4 text-accent-light" />
                {PHONE_DISPLAY}
              </a>
              <p>Thomas Estate, Ajah, Lagos</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}