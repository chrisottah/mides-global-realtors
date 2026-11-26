import type { BotReply } from "@/components/chatbot/ChatbotLogic";
import { ADDRESS, EMAIL, HOURS, PHONES } from "@/lib/contact";

export const greetingMessage =
  "Hello, welcome to Mides Global Realtors. I can point you to listings, answer common questions, or connect you with Anu.";

export const QUICK_REPLIES = [
  { label: "Buy", message: "I want to buy a property" },
  { label: "Rent", message: "I want to rent" },
  { label: "Land", message: "Show me land" },
  { label: "Contact Anu", message: "Contact details" },
];

/** Areas the bot recognises. Keep longer names above shorter ones they contain. */
export const AREAS = [
  { name: "Ibeju Lekki", terms: ["ibeju lekki", "ibeju"] },
  { name: "Lekki", terms: ["lekki"] },
  { name: "Victoria Island", terms: ["victoria island", "vi"] },
  { name: "Ikoyi", terms: ["ikoyi"] },
  { name: "Ajah", terms: ["ajah"] },
  { name: "Epe", terms: ["epe"] },
  { name: "Ikorodu", terms: ["ikorodu"] },
  { name: "Ogun", terms: ["ogun"] },
  { name: "Abuja", terms: ["abuja"] },
  { name: "Osun", terms: ["osun"] },
  { name: "Ibadan", terms: ["ibadan"] },
  { name: "Asaba", terms: ["asaba"] },
];

interface Topic {
  keywords: string[];
  reply: BotReply;
  /** Checked before property searches. */
  priority?: boolean;
}

export const chatTopics: Topic[] = [
  {
    priority: true,
    keywords: ["rent", "renting", "rental", "lease"],
    reply: { text: "We handle rentals. Tell Anu the area, size and budget you have in mind.", whatsapp: true },
  },
  {
    priority: true,
    keywords: ["viewing", "inspect", "inspection", "tour", "visit"],
    reply: { text: "Anu will arrange a viewing at a time that suits you.", whatsapp: true },
  },
  {
    priority: true,
    keywords: ["document", "legal", "title", "c of o", "deed", "paperwork"],
    reply: { text: "Please confirm documents and title for a specific property with Anu.", whatsapp: true },
  },
  {
    priority: true,
    keywords: ["negotiate", "negotiable", "discount"],
    reply: { text: "Price discussions are best handled with Anu directly.", whatsapp: true },
  },
  {
    priority: true,
    keywords: ["manage", "management"],
    reply: {
      text: "Yes, we offer property management.",
      links: [{ label: "Our services", href: "/services" }],
      whatsapp: true,
    },
  },
  {
    keywords: ["contact", "reach", "call", "phone", "number", "email", "whatsapp", "address", "office", "where are you"],
    reply: {
      text: `Phone: ${PHONES.map((p) => p.display).join(" or ")}\nEmail: ${EMAIL}\nOffice: ${ADDRESS}`,
      links: [{ label: "Contact page", href: "/contact" }],
      whatsapp: true,
    },
  },
  {
    keywords: ["hours", "open", "opening", "time", "weekend", "saturday", "sunday"],
    reply: { text: HOURS.map((h) => `${h.days}: ${h.time}`).join("\n") },
  },
  {
    keywords: ["service", "what do you do", "what do you offer"],
    reply: {
      text: "We offer property sales, rentals, management and real estate consulting.",
      links: [{ label: "Our services", href: "/services" }],
    },
  },
  {
    keywords: ["who", "about", "company", "anu", "founder", "ceo", "experience"],
    reply: {
      text: "Mides Global Realtors is a Lagos real estate company founded by Anu, with over 5 years of experience.",
      links: [{ label: "About us", href: "/about" }],
    },
  },
];
