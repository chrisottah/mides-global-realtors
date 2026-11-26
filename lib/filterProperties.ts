import type { Property } from "@/lib/sanity";

export type PropertyFilters = {
  q: string;
  type: "" | "building" | "land";
  category: "" | "residential" | "commercial" | "industrial";
  status: "" | "available" | "pending" | "sold";
  sort: "newest" | "price-asc" | "price-desc";
};

export const TYPE_OPTIONS = [
  { value: "", label: "All types" },
  { value: "building", label: "Buildings" },
  { value: "land", label: "Land" },
];

export const CATEGORY_OPTIONS = [
  { value: "", label: "All categories" },
  { value: "residential", label: "Residential" },
  { value: "commercial", label: "Commercial" },
  { value: "industrial", label: "Industrial" },
];

export const STATUS_OPTIONS = [
  { value: "", label: "Any status" },
  { value: "available", label: "Available" },
  { value: "pending", label: "Pending" },
  { value: "sold", label: "Sold" },
];

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

type RawParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

function oneOf<T extends string>(value: string, allowed: readonly T[], fallback: T): T {
  return (allowed as readonly string[]).includes(value) ? (value as T) : fallback;
}

/** Turns URL search params into a safe, validated filter object. */
export function parseFilters(params: RawParams): PropertyFilters {
  return {
    q: first(params.q).trim().slice(0, 80),
    type: oneOf(first(params.type), ["", "building", "land"], ""),
    category: oneOf(first(params.category), ["", "residential", "commercial", "industrial"], ""),
    status: oneOf(first(params.status), ["", "available", "pending", "sold"], ""),
    sort: oneOf(first(params.sort), ["newest", "price-asc", "price-desc"], "newest"),
  };
}

export function hasActiveFilters(f: PropertyFilters): boolean {
  return Boolean(f.q || f.type || f.category || f.status || f.sort !== "newest");
}

/* ---------- Location / keyword search ---------- */

// Words people use interchangeably. Compared after normalising (lowercase, no hyphens).
const ALIASES: string[][] = [
  ["victoria island", "vi"],
  ["ibeju lekki", "ibeju"],
];

function normalise(text: string): string {
  return text
    .toLowerCase()
    .replace(/[-_,./]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function includesTerm(haystack: string, term: string): boolean {
  if (!term) return true;
  // Very short terms (like "vi") must match a whole word, not part of "villa"
  if (term.length <= 2) return new RegExp(`\\b${term}\\b`).test(haystack);
  return haystack.includes(term);
}

function matchesQuery(property: Property, query: string): boolean {
  const needle = normalise(query);
  if (!needle) return true;

  const haystack = normalise(
    [property.title, property.location, property.shortDescription].filter(Boolean).join(" ")
  );

  const group = ALIASES.find((g) => g.includes(needle));
  const variants = group ?? [needle];
  if (variants.some((v) => includesTerm(haystack, v))) return true;

  // Multi-word search: every word must appear somewhere
  const words = needle.split(" ").filter(Boolean);
  return words.length > 1 && words.every((w) => includesTerm(haystack, w));
}

/* ---------- Sorting ---------- */

function priceValue(p: Property): number | null {
  if (p.priceType === "on_request") return null;
  if (p.priceType === "range") return p.priceFrom ?? null;
  return p.price ?? null;
}

function sortByPrice(list: Property[], direction: "asc" | "desc"): Property[] {
  return [...list].sort((a, b) => {
    const pa = priceValue(a);
    const pb = priceValue(b);
    if (pa === null && pb === null) return 0;
    if (pa === null) return 1; // "contact for price" always last
    if (pb === null) return -1;
    return direction === "asc" ? pa - pb : pb - pa;
  });
}

/** Applies all filters and the chosen sort. Input is expected newest-first. */
export function filterProperties(properties: Property[], f: PropertyFilters): Property[] {
  const result = properties.filter((p) => {
    if (f.type && p.type !== f.type) return false;
    if (f.status && p.status !== f.status) return false;
    if (f.category && !(p.category ?? []).includes(f.category)) return false;
    if (f.q && !matchesQuery(p, f.q)) return false;
    return true;
  });

  if (f.sort === "price-asc") return sortByPrice(result, "asc");
  if (f.sort === "price-desc") return sortByPrice(result, "desc");
  return result;
}
