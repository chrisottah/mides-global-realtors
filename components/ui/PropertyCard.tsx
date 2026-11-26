import Link from "next/link";
import Image from "next/image";
import { MapPin, BedDouble, Bath, Ruler, ArrowRight } from "lucide-react";
import { urlFor, PLACEHOLDER_IMAGE } from "@/lib/sanity/client";
import { getFormattedPrice, getFormattedSize } from "@/lib/sanity";
import type { Property } from "@/lib/sanity";

function capitalise(value: string) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function PropertyCard({ property }: { property: Property }) {
  if (!property || !property.slug?.current) return null;

  let imageUrl = PLACEHOLDER_IMAGE;
  try {
    imageUrl = urlFor(property.images?.[0]);
  } catch {
    imageUrl = PLACEHOLDER_IMAGE;
  }

  const price = getFormattedPrice(property);
  const size = getFormattedSize(property);
  const isSold = property.status === "sold";
  const isPending = property.status === "pending";
  const isRange = property.priceType === "range";
  const onRequest = price === "Contact for Price";

  const label = [
    property.type === "land" ? "Land" : "Building",
    ...(property.category ?? []).map(capitalise),
  ].join(" · ");

  const showRooms = property.type === "building";

  return (
    <Link
      href={`/properties/${property.slug.current}`}
      className="group flex h-full flex-col"
    >
      {/* Photo */}
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Image
          src={imageUrl}
          alt={property.title || "Property"}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className={`object-cover transition-transform duration-700 group-hover:scale-105 ${
            isSold ? "grayscale" : ""
          }`}
        />

        <div className="absolute left-3 top-3 flex gap-2">
          {property.featured && !isSold && (
            <span className="bg-accent-dark px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white">
              Featured
            </span>
          )}
          {isSold && (
            <span className="bg-ink px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-white">
              Sold
            </span>
          )}
          {isPending && (
            <span className="bg-white px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-accent-dark">
              Pending
            </span>
          )}
        </div>
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col pt-5">
        <p className="eyebrow">{label}</p>

        <h3 className="mt-2 line-clamp-2 font-serif text-2xl font-semibold leading-snug text-ink transition-colors group-hover:text-accent-dark">
          {property.title}
        </h3>

        <p className="mt-2 flex items-center gap-1.5 text-sm text-muted">
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span className="line-clamp-1">{property.location}</span>
        </p>

        {(size || (showRooms && (property.bedrooms || property.bathrooms))) && (
          <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-ink/80">
            {size && (
              <li className="flex items-center gap-1.5">
                <Ruler className="h-4 w-4 text-accent" />
                {size}
              </li>
            )}
            {showRooms && property.bedrooms ? (
              <li className="flex items-center gap-1.5">
                <BedDouble className="h-4 w-4 text-accent" />
                {property.bedrooms} bed
              </li>
            ) : null}
            {showRooms && property.bathrooms ? (
              <li className="flex items-center gap-1.5">
                <Bath className="h-4 w-4 text-accent" />
                {property.bathrooms} bath
              </li>
            ) : null}
          </ul>
        )}

        <div className="h-6" aria-hidden />

        {/* Price row, pinned to the bottom so cards line up in a grid */}
        <div className="mt-auto flex items-end justify-between gap-4 border-t border-line pt-4">
          <div>
            {isRange && (
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
                Price range
              </p>
            )}
            {onRequest ? (
              <p className="text-base font-medium text-muted">Contact for price</p>
            ) : (
              <p
                className={`font-serif font-semibold text-ink ${
                  isRange ? "text-xl" : "text-2xl"
                }`}
              >
                {price}
              </p>
            )}
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-dark transition-all group-hover:gap-2.5">
            Details
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}