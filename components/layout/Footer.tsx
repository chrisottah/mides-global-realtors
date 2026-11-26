import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, Mail } from "lucide-react";

/**
 * Paste your real profile links here. Only entries with an href are shown,
 * so nothing appears until you fill them in.
 */
const SOCIALS: { label: string; href: string }[] = [
  { label: "Instagram", href: "" },
  { label: "Facebook", href: "" },
  { label: "LinkedIn", href: "" },
  { label: "X", href: "" },
];

const exploreLinks = [
  { href: "/properties", label: "Properties" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const socials = SOCIALS.filter((s) => s.href);

  return (
    <footer className="border-t-2 border-accent bg-ink text-white/70">
      <div className="wrap py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center bg-white p-0.5">
                <Image
                  src="/images/logo.jpg"
                  alt="Mides Global Realtors logo"
                  width={44}
                  height={44}
                  className="object-contain"
                />
              </span>
              <span className="leading-none">
                <span className="block font-serif text-2xl font-semibold tracking-wide text-white">
                  MIDES <span className="text-accent-light">GLOBAL</span>
                </span>
                <span className="mt-1 block text-[0.6rem] font-semibold uppercase tracking-[0.35em] text-white/60">
                  Realtors
                </span>
              </span>
            </div>
            <p className="mt-6 max-w-sm font-serif text-2xl leading-snug text-white">
              Building dreams, facilitating futures, and guarding the essence of home.
            </p>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2 lg:col-start-7">
            <h3 className="eyebrow text-accent-light">Explore</h3>
            <ul className="mt-5 space-y-3 text-sm">
              {exploreLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="transition-colors hover:text-white">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-4">
            <h3 className="eyebrow text-accent-light">Contact</h3>
            <ul className="mt-5 space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                <span>Thomas Estate, Ajah, Lagos</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                <span>
                  <a href="tel:+2349033581493" className="transition-colors hover:text-white">
                    0903 358 1493
                  </a>
                  {" / "}
                  <a href="tel:+2348164690627" className="transition-colors hover:text-white">
                    0816 469 0627
                  </a>
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                <a
                  href="mailto:midesglobalrealtors@gmail.com"
                  className="break-all transition-colors hover:text-white"
                >
                  midesglobalrealtors@gmail.com
                </a>
              </li>
            </ul>

            {socials.length > 0 && (
              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {socials.map(({ label, href }) => (
                  <li key={label}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="border-b border-white/30 pb-0.5 transition-colors hover:border-white hover:text-white"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Mides Global Realtors. All rights reserved.</p>
          <p>Lagos, Nigeria</p>
        </div>
      </div>
    </footer>
  );
}