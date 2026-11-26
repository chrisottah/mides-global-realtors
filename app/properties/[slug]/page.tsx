import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, BedDouble, Bath, Ruler, Check, MessageCircle, CalendarCheck } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Chatbot from "@/components/chatbot/Chatbot";
import Popup from "@/components/ui/Popup";
import PropertyCard from "@/components/ui/PropertyCard";
import PropertyDetailClient from "./PropertyDetailClient";
import {
  getPropertyBySlug,
  getAllProperties,
  getAllPropertySlugs,
  getFormattedPrice,
  getFormattedSize,
} from "@/lib/sanity";
import type { Property } from "@/lib/sanity";
import { imageBuilder } from "@/lib/sanity/client";
import { whatsappLink } from "@/lib/contact";

// Pages are built once, then refreshed from Sanity at most every minute
export const revalidate = 60;

const SITE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://midesglobalrealtors.com";

const STATUS_LABEL: Record<Property["status"], string> = {
  available: "Available",
  pending: "Pending",
  sold: "Sold",
};

function capitalise(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

/** 1200x630 crop so WhatsApp / social previews look right. */
function shareImage(property: Property): string | undefined {
  const image = property.images?.[0];
  if (!image?.asset) return undefined;
  try {
    return imageBuilder.image(image as never).width(1200).height(630).fit("crop").url();
  } catch {
    return undefined;
  }
}

export async function generateStaticParams() {
  try {
    const slugs = await getAllPropertySlugs();
    return slugs.map((slug) => ({ slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) return { title: "Property not found" };

  const description =
    property.shortDescription ||
    (property.description ? property.description.replace(/\s+/g, " ").slice(0, 155) : "") ||
    `${property.title} in ${property.location}`;
  const image = shareImage(property);

  return {
    title: property.title,
    description,
    alternates: { canonical: `/properties/${slug}` },
    openGraph: {
      type: "website",
      title: property.title,
      description,
      images: image ? [{ url: image, width: 1200, height: 630, alt: property.title }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title: property.title,
      description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);
  if (!property) notFound();

  const price = getFormattedPrice(property);
  const size = getFormattedSize(property);
  const isRange = property.priceType === "range";
  const onRequest = price === "Contact for Price";
  const isBuilding = property.type === "building";
  const isSold = property.status === "sold";
  const isPending = property.status === "pending";
  const categories = (property.category ?? []).map(capitalise);
  const propertyUrl = `${SITE_URL}/properties/${property.slug.current}`;

  // Related: other listings, same type first, never sold
  let related: Property[] = [];
  try {
    const all = await getAllProperties();
    related = all
      .filter((p) => p._id !== property._id && p.status !== "sold")
      .sort((a, b) => Number(b.type === property.type) - Number(a.type === property.type))
      .slice(0, 3);
  } catch {
    related = [];
  }

  const specs: { label: string; value: string }[] = [
    { label: "Type", value: isBuilding ? "Building" : "Land" },
    ...(categories.length ? [{ label: "Category", value: categories.join(", ") }] : []),
    { label: "Location", value: property.location },
    ...(isBuilding && property.bedrooms ? [{ label: "Bedrooms", value: String(property.bedrooms) }] : []),
    ...(isBuilding && property.bathrooms ? [{ label: "Bathrooms", value: String(property.bathrooms) }] : []),
    ...(size ? [{ label: "Size", value: size }] : []),
    { label: "Status", value: STATUS_LABEL[property.status] ?? "Available" },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: property.title,
    description: property.shortDescription || property.description || property.title,
    url: propertyUrl,
    image: shareImage(property),
    datePosted: property.publishedAt,
    ...(property.priceType === "fixed" && property.price
      ? {
          offers: {
            "@type": "Offer",
            price: property.price,
            priceCurrency: "NGN",
            availability:
              property.status === "available"
                ? "https://schema.org/InStock"
                : "https://schema.org/SoldOut",
          },
        }
      : {}),
  };

  const whatsappMessage = `Hello Anu! I'm interested in "${property.title}" located at ${property.location}. ${propertyUrl}`;

  return (
    <>
      <Navbar />

      <main className="pb-24 pt-28 md:pt-32">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />

        <div className="wrap">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-xs font-semibold uppercase tracking-[0.16em] text-muted">
            <Link href="/properties" className="transition-colors hover:text-accent-dark">
              Properties
            </Link>
            <span className="mx-2" aria-hidden>
              /
            </span>
            <span className="text-ink">{property.title}</span>
          </nav>

          {/* Title */}
          <header className="mt-6 max-w-4xl">
            <p className="eyebrow">
              {[isBuilding ? "Building" : "Land", ...categories].join(" · ")}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-semibold leading-[1.08] md:text-6xl">
              {property.title}
            </h1>
            <p className="mt-4 flex items-center gap-2 text-muted">
              <MapPin className="h-4 w-4 shrink-0 text-accent" />
              {property.location}
            </p>
          </header>

          <div className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-3">
            {/* Gallery */}
            <div className="lg:col-span-2">
              <PropertyDetailClient rawImages={property.images || []} title={property.title} />
            </div>

            {/* Price + enquiry card (sits beside the gallery on desktop, right after it on mobile) */}
            <aside className="self-start border border-line bg-white p-6 md:p-8 lg:sticky lg:top-28 lg:col-start-3 lg:row-span-2 lg:row-start-1">
              {(isSold || isPending) && (
                <p className="mb-6 bg-sand px-4 py-3 text-sm font-medium text-ink">
                  {isSold
                    ? "This property has been sold. Contact us for similar listings."
                    : "This property is currently pending. Contact us to check availability."}
                </p>
              )}

              <p className="eyebrow">{isRange ? "Price range" : "Price"}</p>
              {onRequest ? (
                <p className="mt-2 font-serif text-3xl font-semibold">Contact for price</p>
              ) : (
                <p
                  className={`mt-2 font-serif font-semibold leading-tight ${
                    isRange ? "text-3xl" : "text-4xl md:text-5xl"
                  }`}
                >
                  {price}
                </p>
              )}

              <dl className="mt-8 border-t border-line text-sm">
                {specs.map(({ label, value }) => (
                  <div key={label} className="flex justify-between gap-6 border-b border-line py-3">
                    <dt className="text-muted">{label}</dt>
                    <dd className="text-right font-medium">{value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-8 space-y-3">
                <a
                  href={whatsappLink(whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn w-full bg-whatsapp text-ink hover:brightness-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  Inquire on WhatsApp
                </a>
                <Link
                  href={`/contact?property=${encodeURIComponent(property.title)}`}
                  className="btn btn-outline w-full"
                >
                  <CalendarCheck className="h-4 w-4" />
                  Request a viewing
                </Link>
              </div>

              <p className="mt-5 text-center text-xs text-muted">Contact Anu directly</p>
            </aside>

            {/* Description + features */}
            <div className="lg:col-span-2">
              {property.description && (
                <section>
                  <h2 className="font-serif text-3xl font-semibold">About this property</h2>
                  <p className="mt-5 whitespace-pre-line leading-relaxed text-ink/80">
                    {property.description}
                  </p>
                </section>
              )}

              {property.features && property.features.length > 0 && (
                <section className="mt-14">
                  <h2 className="font-serif text-3xl font-semibold">Key features</h2>
                  <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                    {property.features.map((feature, i) => (
                      <li
                        key={`${feature}-${i}`}
                        className="flex items-center gap-3 border-b border-line py-3 text-sm"
                      >
                        <Check className="h-4 w-4 shrink-0 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </div>
          </div>
        </div>
      </main>

      {related.length > 0 && (
        <section className="bg-sand py-20 md:py-24">
          <div className="wrap">
            <p className="eyebrow">Keep exploring</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold md:text-5xl">You may also like</h2>
            <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <PropertyCard key={p._id} property={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
      <Chatbot />
      <Popup />
    </>
  );
}
