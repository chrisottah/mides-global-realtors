/** Single source of truth for contact details used across the site. */
export const WHATSAPP_NUMBER = "2349033581493";

export const PHONES = [
  { display: "0903 358 1493", tel: "+2349033581493" },
  { display: "0816 469 0627", tel: "+2348164690627" },
];

export const EMAIL = "midesglobalrealtors@gmail.com";
export const ADDRESS = "Thomas Estate, Ajah, Lagos";

export const HOURS = [
  { days: "Monday - Saturday", time: "9AM - 6PM" },
  { days: "Sunday", time: "Closed" },
];

/** Opens a WhatsApp chat with Anu, optionally with a pre-filled message. */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${WHATSAPP_NUMBER}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
