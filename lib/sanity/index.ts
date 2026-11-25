import { sanityClient } from "./client";

/** How long (seconds) a page is served from cache before it re-checks Sanity. */
export const REVALIDATE_SECONDS = 60;

/** How many properties the homepage shows. */
export const HOMEPAGE_LIMIT = 6;

export interface SanityImage {
  asset?: { _id: string; url: string };
  caption?: string;
}

export interface Property {
  _id: string;
  title: string;
  slug: { current: string };
  type: "building" | "land";
  category: string[];
  priceType: "fixed" | "range" | "on_request";
  price?: number;
  priceFrom?: number;
  priceTo?: number;
  priceDisplay?: string;
  location: string;
  sizeType?: "single" | "range" | "unspecified";
  size?: string;
  sizeFrom?: string;
  sizeTo?: string;
  bedrooms?: number;
  bathrooms?: number;
  status: "available" | "sold" | "pending";
  /** Only loaded for the detail page, not for list/card queries. */
  description?: string;
  shortDescription?: string;
  images: SanityImage[];
  features?: string[];
  featured?: boolean | null;
  publishedAt?: string;
}

/* ------------------------------------------------------------------ */
/* Queries                                                             */
/* ------------------------------------------------------------------ */

const BASE_FIELDS = `
  _id, title, slug, type,
  "category": coalesce(category, []),
  priceType, price, priceFrom, priceTo, priceDisplay,
  location, sizeType, size, sizeFrom, sizeTo,
  bedrooms, bathrooms, status, shortDescription,
  features, featured, publishedAt
`;

// Cards only need the cover photo, so list queries load just the first image.
const LIST_FIELDS = `
  ${BASE_FIELDS},
  "images": images[0...1]{ asset->{ _id, url }, caption }
`;

// The detail page needs the full description and every image.
const DETAIL_FIELDS = `
  ${BASE_FIELDS},
  description,
  "images": images[]{ asset->{ _id, url }, caption }
`;

const ORDER = `order(publishedAt desc, _createdAt desc)`;

function fetchSanity<T>(
  query: string,
  params: Record<string, unknown> = {},
  tags: string[] = ["property"]
): Promise<T> {
  return sanityClient.fetch<T>(query, params, {
    next: { revalidate: REVALIDATE_SECONDS, tags },
  });
}

/* ------------------------------------------------------------------ */
/* Data functions                                                      */
/* ------------------------------------------------------------------ */

/** Every property in Sanity (available, pending and sold), newest first. */
export async function getAllProperties(): Promise<Property[]> {
  const query = `*[_type == "property" && defined(slug.current)] | ${ORDER} { ${LIST_FIELDS} }`;
  return (await fetchSanity<Property[]>(query)) ?? [];
}

/** One property with full details, or null if the slug doesn't exist. */
export async function getPropertyBySlug(slug: string): Promise<Property | null> {
  const query = `*[_type == "property" && slug.current == $slug][0] { ${DETAIL_FIELDS} }`;
  return (await fetchSanity<Property | null>(query, { slug })) ?? null;
}

/** All slugs, used to pre-build property pages. */
export async function getAllPropertySlugs(): Promise<string[]> {
  const query = `*[_type == "property" && defined(slug.current)].slug.current`;
  return (await fetchSanity<string[]>(query)) ?? [];
}

/**
 * Homepage properties.
 * 1. Everything ticked "Featured" in Sanity (except sold), newest first.
 * 2. If that is fewer than `limit`, the gap is filled with the newest available listings.
 */
export async function getHomepageProperties(
  limit: number = HOMEPAGE_LIMIT
): Promise<Property[]> {
  const query = `{
    "featured": *[_type == "property" && featured == true && status != "sold" && defined(slug.current)]
      | ${ORDER}[0...$limit] { ${LIST_FIELDS} },
    "recent": *[_type == "property" && status == "available" && featured != true && defined(slug.current)]
      | ${ORDER}[0...$limit] { ${LIST_FIELDS} }
  }`;

  const result = await fetchSanity<{ featured: Property[]; recent: Property[] }>(query, {
    limit,
  });

  return [...(result?.featured ?? []), ...(result?.recent ?? [])].slice(0, limit);
}

/** @deprecated Use getHomepageProperties. Kept so existing imports keep working. */
export const getRecentProperties = getHomepageProperties;

/* ------------------------------------------------------------------ */
/* Formatting helpers                                                  */
/* ------------------------------------------------------------------ */

// A fixed locale avoids server/browser mismatches (hydration warnings).
export function formatNaira(value: number): string {
  return `₦${value.toLocaleString("en-NG")}`;
}

export function getFormattedPrice(property: Property): string {
  if (property.priceType === "on_request") return "Contact for Price";
  if (property.priceType === "range") {
    return `${formatNaira(property.priceFrom || 0)} - ${formatNaira(property.priceTo || 0)}`;
  }
  if (property.priceDisplay) return property.priceDisplay;
  if (property.price) return formatNaira(property.price);
  return "Contact for Price";
}

export function getFormattedSize(property: Property): string | null {
  if (property.sizeType === "range" && property.sizeFrom && property.sizeTo) {
    return `${property.sizeFrom} - ${property.sizeTo} sqm`;
  }
  if (property.sizeType === "single" && property.size) return property.size;
  return null;
}