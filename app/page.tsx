import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PropertyCard from "@/components/ui/PropertyCard";
import Popup from "@/components/ui/Popup";
import Chatbot from "@/components/chatbot/Chatbot";
import Reveal from "@/components/ui/Reveal";
import { getHomepageProperties } from "@/lib/sanity";
import type { Property } from "@/lib/sanity";

// Re-check Sanity at most once a minute
export const revalidate = 60;

const services = [
  { title: "Property Sales", desc: "Find your dream home or investment property" },
  { title: "Property Rentals", desc: "Flexible rental options across prime locations" },
  { title: "Property Management", desc: "Full-service property management solutions" },
];

const areas = ["Lekki", "Victoria Island", "Ikoyi", "Ajah", "Ibeju-Lekki"];

async function loadProperties(): Promise<Property[]> {
  try {
    return await getHomepageProperties();
  } catch (error) {
    console.error("Could not load homepage properties:", error);
    return [];
  }
}

export default async function Home() {
  const properties = await loadProperties();

  return (
    <>
      <Navbar variant="transparent" />

      <main>
        {/* ───────────── Hero ───────────── */}
        <section className="relative isolate flex min-h-[100svh] items-end overflow-hidden bg-ink text-white">
          <Image
            src="/images/hero-bg.jpg"
            alt="Aerial view of the Lagos skyline and lagoon"
            fill
            priority
            quality={85}
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-ink/45" />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-ink/60 to-ink/10" />
          <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-linear-to-t from-ink/90 to-transparent" />

          <div className="wrap pb-12 pt-40 md:pb-16">
            <p className="eyebrow animate-fade-up text-accent-light">
              Mides Global Realtors &middot; Lagos
            </p>

            <h1
              className="animate-fade-up mt-5 max-w-3xl font-serif text-5xl font-semibold leading-[1.03] md:text-7xl lg:text-[5.5rem]"
              style={{ animationDelay: "100ms" }}
            >
              Find a place worth{" "}
              <span className="text-accent-light">coming home to.</span>
            </h1>

            <p
              className="animate-fade-up mt-6 max-w-xl text-base leading-relaxed text-white/80 md:text-lg"
              style={{ animationDelay: "200ms" }}
            >
              Premium homes, land and investment properties in Lekki, VI, Ikoyi, Ajah and
              across Nigeria, backed by over 5 years of experience in real estate.
            </p>

            {/* Search: plain GET form, works without JavaScript */}
            <form
              action="/properties"
              method="get"
              className="animate-fade-up mt-10 flex max-w-3xl flex-col bg-white text-ink shadow-2xl sm:flex-row sm:items-stretch"
              style={{ animationDelay: "300ms" }}
            >
              <label className="flex-1 border-b border-line px-5 py-3 transition-colors focus-within:bg-sand sm:border-b-0 sm:border-r">
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  Property type
                </span>
                <select
                  name="type"
                  defaultValue=""
                  className="mt-1 w-full bg-transparent text-sm font-medium outline-none"
                >
                  <option value="">All properties</option>
                  <option value="building">Homes &amp; buildings</option>
                  <option value="land">Land</option>
                </select>
              </label>
              <label className="flex-[1.4] border-b border-line px-5 py-3 transition-colors focus-within:bg-sand sm:border-b-0">
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-muted">
                  Location
                </span>
                <input
                  type="text"
                  name="q"
                  placeholder="Lekki, Ikoyi, Ajah..."
                  className="mt-1 w-full bg-transparent text-sm font-medium outline-none placeholder:text-muted/70"
                />
              </label>
              <button type="submit" className="btn btn-primary rounded-none px-10 py-5 sm:py-0">
                Search
              </button>
            </form>

            {/* Facts strip, all taken from existing site copy */}
            <dl
              className="animate-fade-up mt-14 grid gap-6 border-t border-white/15 pt-6 sm:grid-cols-3"
              style={{ animationDelay: "400ms" }}
            >
              {[
                { n: "5+", t: "Years of experience in Lagos real estate" },
                { n: "5", t: "Prime areas: Lekki, VI, Ikoyi, Ajah & Ibeju-Lekki" },
                { n: "3", t: "Services: sales, rentals & management" },
              ].map((f) => (
                <div key={f.n + f.t} className="flex items-baseline gap-4">
                  <dt className="font-serif text-4xl font-semibold text-accent-light">{f.n}</dt>
                  <dd className="text-sm leading-snug text-white/70">{f.t}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ───────────── Properties (controlled from Sanity) ───────────── */}
        <section className="bg-paper py-20 md:py-28">
          <div className="wrap">
            <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">Our portfolio</p>
                <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
                  Selected properties
                </h2>
              </div>
              <Link
                href="/properties"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent-dark transition-all hover:gap-3"
              >
                View all properties
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>

            {properties.length === 0 ? (
              <div className="mt-12 border border-line bg-white px-6 py-16 text-center">
                <p className="font-serif text-2xl font-semibold">New listings are on their way</p>
                <p className="mt-2 text-muted">
                  Get in touch and we&rsquo;ll match you with something suitable.
                </p>
                <Link href="/contact" className="btn btn-primary mt-6">
                  Contact us
                </Link>
              </div>
            ) : (
              <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
                {properties.map((property, i) => (
                  <Reveal key={property._id} delay={(i % 3) * 0.08} className="h-full">
                    <PropertyCard property={property} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ───────────── About ───────────── */}
        <section className="bg-white py-20 md:py-28">
          <div className="wrap grid items-center gap-14 md:grid-cols-2 lg:gap-24">
            <Reveal className="relative mx-auto w-full max-w-md md:max-w-none">
              <div
                className="absolute -bottom-4 -right-4 h-full w-full border border-accent"
                aria-hidden
              />
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src="/images/anu.jpg"
                  alt="Anu, realtor at Mides Global"
                  fill
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow">Meet your realtor</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
                Anu, a trusted partner in Lagos real estate
              </h2>
              <p className="mt-6 leading-relaxed text-muted">
                With over 5 years of experience in Lagos real estate, I&rsquo;m committed to
                helping you find your perfect home or investment property with integrity and
                transparency.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Whether you&rsquo;re buying, selling, or renting, I provide personalized service
                across Lekki, VI, Ikoyi, Ajah, Ibeju Lekki, and beyond.
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 border-b border-accent pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent-dark transition-all hover:gap-3"
              >
                Learn more about me
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Reveal>
          </div>
        </section>

        {/* ───────────── Services ───────────── */}
        <section className="bg-sand py-20 md:py-28">
          <div className="wrap">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">What we do</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
                Comprehensive real estate solutions, tailored to you
              </h2>
            </Reveal>

            <div className="mt-14 grid border-t border-ink/15 md:grid-cols-3">
              {services.map((service, i) => (
                <Reveal
                  key={service.title}
                  delay={i * 0.1}
                  className="border-b border-ink/15 py-10 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0"
                >
                  <p className="font-serif text-xl font-semibold text-accent-dark">
                    0{i + 1}
                  </p>
                  <h3 className="mt-4 font-serif text-3xl font-semibold">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{service.desc}</p>
                </Reveal>
              ))}
            </div>

            <Link
              href="/services"
              className="mt-10 inline-flex items-center gap-2 border-b border-accent pb-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent-dark transition-all hover:gap-3"
            >
              Explore our services
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>

        {/* ───────────── Areas ───────────── */}
        <section className="bg-ink py-20 text-white md:py-28">
          <div className="wrap">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-accent-light">Where we work</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
                Prime locations across Lagos
              </h2>
            </Reveal>

            <ul className="mt-12 border-b border-white/15">
              {areas.map((area) => (
                <li key={area}>
                  <Link
                    href={`/properties?q=${encodeURIComponent(area)}`}
                    className="group flex items-center justify-between border-t border-white/15 py-6 transition-colors hover:text-accent-light"
                  >
                    <span className="font-serif text-3xl font-semibold md:text-5xl">{area}</span>
                    <span className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.16em] text-white/50 transition-colors group-hover:text-accent-light">
                      <span className="hidden sm:inline">View properties</span>
                      <ArrowUpRight className="h-6 w-6" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ───────────── Closing call to action ───────────── */}
        <section className="bg-paper py-24 md:py-32">
          <Reveal className="wrap max-w-3xl text-center">
            <p className="eyebrow">Let&rsquo;s talk</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-6xl">
              Ready to find your next property?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted">
              Tell us what you&rsquo;re looking for and we&rsquo;ll take it from there.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">
                Get in touch
              </Link>
              <a href="tel:+2349033581493" className="btn btn-outline">
                Call 0903 358 1493
              </a>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
      <Popup />
      <Chatbot />
    </>
  );
}