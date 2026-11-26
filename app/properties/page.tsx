import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import PropertyCard from "@/components/ui/PropertyCard";
import FilterBar from "@/components/properties/FilterBar";
import Popup from "@/components/ui/Popup";
import Chatbot from "@/components/chatbot/Chatbot";
import { getAllProperties } from "@/lib/sanity";
import type { Property } from "@/lib/sanity";
import { filterProperties, hasActiveFilters, parseFilters } from "@/lib/filterProperties";
import { whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Properties for Sale in Lagos",
  description:
    "Browse homes, land and investment properties in Lekki, VI, Ikoyi, Ajah and across Nigeria from Mides Global Realtors.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function Grid({ properties }: { properties: Property[] }) {
  return (
    <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
      {properties.map((property) => (
        <PropertyCard key={property._id} property={property} />
      ))}
    </div>
  );
}

export default async function PropertiesPage({ searchParams }: { searchParams: SearchParams }) {
  const filters = parseFilters(await searchParams);

  let all: Property[] = [];
  let loadFailed = false;
  try {
    all = await getAllProperties();
  } catch (error) {
    console.error("Could not load properties:", error);
    loadFailed = true;
  }

  const filtered = filterProperties(all, filters);

  // With no status chosen, sold listings drop to their own section at the bottom
  const groupSold = filters.status === "";
  const current = groupSold ? filtered.filter((p) => p.status !== "sold") : filtered;
  const sold = groupSold ? filtered.filter((p) => p.status === "sold") : [];

  const active = hasActiveFilters(filters);
  const resultText = `${filtered.length} ${filtered.length === 1 ? "property" : "properties"}`;

  return (
    <>
      <Navbar variant="transparent" />

      <main>
        <PageHeader
          eyebrow="Our portfolio"
          title="Properties"
          description="Browse our complete collection of homes, land and investment properties in Lagos and across Nigeria."
        />

        <section className="bg-paper pb-24">
          <div className="wrap">
            <div className="relative z-10 -mt-10">
              <FilterBar values={filters} />
            </div>

            {loadFailed ? (
              <div className="mt-14 border border-line bg-white px-6 py-16 text-center">
                <p className="font-serif text-2xl font-semibold">We couldn&rsquo;t load listings right now</p>
                <p className="mt-2 text-muted">Please refresh the page, or get in touch and we&rsquo;ll help directly.</p>
                <Link href="/contact" className="btn btn-primary mt-6">
                  Contact us
                </Link>
              </div>
            ) : (
              <>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <p className="text-muted">
                    <span className="font-semibold text-ink">{resultText}</span>
                    {active ? " match your search" : ""}
                  </p>
                  {active && (
                    <Link
                      href="/properties"
                      className="border-b border-accent pb-0.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent-dark"
                    >
                      Clear filters
                    </Link>
                  )}
                </div>

                {filtered.length === 0 ? (
                  <div className="mt-8 border border-line bg-white px-6 py-16 text-center">
                    <p className="font-serif text-2xl font-semibold">
                      {active ? "No properties match your search" : "No properties listed yet"}
                    </p>
                    <p className="mx-auto mt-2 max-w-md text-muted">
                      {active
                        ? "Try a different location or clear the filters. If you can't find what you want, tell us and we'll look for it."
                        : "New listings are on their way. Get in touch and we'll match you with something suitable."}
                    </p>
                    <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                      {active && (
                        <Link href="/properties" className="btn btn-outline">
                          Clear filters
                        </Link>
                      )}
                      <a
                        href={whatsappLink("Hello Anu! I'm looking for a property. Can you help me find one?")}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn bg-whatsapp text-ink hover:brightness-95"
                      >
                        <MessageCircle className="h-4 w-4" />
                        Ask Anu on WhatsApp
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="mt-8 space-y-20">
                    {current.length > 0 && <Grid properties={current} />}

                    {sold.length > 0 && (
                      <div>
                        <div className="mb-8 border-t border-line pt-10">
                          <p className="eyebrow">Track record</p>
                          <h2 className="mt-2 font-serif text-3xl font-semibold md:text-4xl">
                            Recently sold
                          </h2>
                        </div>
                        <Grid properties={sold} />
                      </div>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
      <Popup />
    </>
  );
}
