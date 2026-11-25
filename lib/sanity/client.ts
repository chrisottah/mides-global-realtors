import { createClient } from "@sanity/client";
import { createImageUrlBuilder } from "@sanity/image-url";

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "guruykmg";
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const apiVersion = "2024-04-01";

export const sanityClient = createClient({
  projectId,
  dataset,
  apiVersion,
  // Bypass the CDN so new/edited listings show up as soon as the page re-validates.
  useCdn: false,
  // Only published documents are ever returned (drafts stay hidden).
  perspective: "published",
});

export const imageBuilder = createImageUrlBuilder({ projectId, dataset });

export const PLACEHOLDER_IMAGE = "/images/placeholder.jpg";

export function urlFor(source: any): string {
  if (!source || !source.asset) return PLACEHOLDER_IMAGE;
  return imageBuilder.image(source).url();
}