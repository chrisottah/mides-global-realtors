import { chatTopics, AREAS } from "@/lib/chatbotData";

export interface ChatLink {
  label: string;
  href: string;
}

export interface BotReply {
  text: string;
  links?: ChatLink[];
  /** When set, a WhatsApp button is shown. */
  whatsapp?: boolean;
}

function normalise(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

/** Whole-word match (also allows a plural "s"), so "vi" does not match "services". */
function has(text: string, phrase: string): boolean {
  return new RegExp(`\\b${phrase}s?\\b`).test(text);
}

const hasAny = (text: string, phrases: string[]) => phrases.some((p) => has(text, p));

/** Builds a link to the properties page using its URL filters. */
function listingReply(text: string): BotReply | null {
  // Longest names are listed first in AREAS, so "ibeju lekki" wins over "lekki"
  const area = AREAS.find((a) => a.terms.some((t) => has(text, t)));
  const land = hasAny(text, ["land", "plot", "acre"]);
  const building = hasAny(text, ["house", "home", "duplex", "bungalow", "apartment", "flat", "building", "villa", "mansion"]);
  const commercial = hasAny(text, ["commercial", "office space", "shop", "warehouse"]);
  const general = hasAny(text, ["buy", "buying", "purchase", "property", "properties", "listing", "available", "price", "cost", "how much", "budget", "invest"]);

  if (!area && !land && !building && !commercial && !general) return null;

  const params = new URLSearchParams();
  if (land) params.set("type", "land");
  else if (building) params.set("type", "building");
  if (commercial) params.set("category", "commercial");
  if (area) params.set("q", area.name);

  const noun = land ? "land" : commercial ? "commercial properties" : building ? "homes and buildings" : "properties";
  const place = area ? ` in ${area.name}` : "";
  const query = params.toString();

  return {
    text: `You can see our ${noun}${place} below. If nothing fits, Anu can help you directly.`,
    links: [{ label: `View ${noun}${place}`, href: query ? `/properties?${query}` : "/properties" }],
    whatsapp: true,
  };
}

export function getChatbotReply(input: string): BotReply {
  const text = normalise(input);

  if (/^(hi|hello|hey|howdy|good (morning|afternoon|evening))( there| anu)?$/.test(text)) {
    return { text: "Hello! What are you looking for?" };
  }
  if (hasAny(text, ["thank you", "thank", "thanks"])) {
    return { text: "You're welcome. Can I help with anything else?" };
  }

  // Specific questions first, then property searches, then general topics
  const match = (priority: boolean) =>
    chatTopics.find((t) => Boolean(t.priority) === priority && hasAny(text, t.keywords));

  return (
    match(true)?.reply ??
    listingReply(text) ??
    match(false)?.reply ?? {
      text: "I'm not sure about that one. Anu can answer it on WhatsApp.",
      whatsapp: true,
    }
  );
}
