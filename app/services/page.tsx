import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Chatbot from "@/components/chatbot/Chatbot";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Property sales, rentals, management and real estate consulting across Lagos. Comprehensive real estate solutions tailored to your needs.",
};

const services = [
  {
    title: "Property Sales",
    description: "Find your dream home or perfect investment property with our expert guidance.",
    items: ["Residential Homes", "Luxury Villas", "Commercial Spaces", "Land/Plots"],
  },
  {
    title: "Property Rentals",
    description: "Flexible rental options across prime locations in Lagos and beyond.",
    items: ["Short-term Rentals", "Long-term Leases", "Corporate Housing", "Apartment Rentals"],
  },
  {
    title: "Property Management",
    description: "Full-service property management to maximize your investment returns.",
    items: ["Tenant Screening", "Rent Collection", "Maintenance", "Property Inspections"],
  },
  {
    title: "Real Estate Consulting",
    description: "Expert advice on property investment, market trends, and opportunities.",
    items: ["Market Analysis", "Investment Strategy", "Property Valuation", "Legal Guidance"],
  },
];

const solutions = [
  { title: "Residential", text: "Flats, Houses, Apartments" },
  { title: "Commercial", text: "Offices, Shops, Warehouses" },
  { title: "Industrial", text: "Factories, Workshops" },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar variant="transparent" />

      <main>
        <PageHeader
          eyebrow="What we do"
          title="Our services"
          description="Comprehensive real estate solutions tailored to your needs."
        />

        {/* Services */}
        <section className="bg-paper py-8 md:py-12">
          <div className="wrap">
            {services.map((service, i) => (
              <Reveal
                key={service.title}
                className="grid gap-8 border-b border-line py-12 md:grid-cols-12 md:py-16"
              >
                <p className="font-serif text-3xl font-semibold text-accent-dark md:col-span-1">
                  0{i + 1}
                </p>
                <div className="md:col-span-5">
                  <h2 className="font-serif text-4xl font-semibold leading-tight">{service.title}</h2>
                  <p className="mt-4 max-w-md leading-relaxed text-muted">{service.description}</p>
                </div>
                <ul className="grid gap-x-8 sm:grid-cols-2 md:col-span-6">
                  {service.items.map((item) => (
                    <li key={item} className="flex items-center gap-3 border-b border-line py-3 text-sm">
                      <Check className="h-4 w-4 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Property solutions */}
        <section className="bg-sand py-20 md:py-28">
          <div className="wrap">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Every kind of space</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
                Property solutions we offer
              </h2>
            </Reveal>

            <div className="mt-12 grid border-t border-ink/15 md:grid-cols-3">
              {solutions.map((s, i) => (
                <Reveal
                  key={s.title}
                  delay={i * 0.1}
                  className="border-b border-ink/15 py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0"
                >
                  <h3 className="font-serif text-3xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-muted">{s.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-ink py-20 text-center text-white md:py-28">
          <Reveal className="wrap max-w-3xl">
            <h2 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">
              Not sure which service you need?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-white/70">
              Tell us what you&rsquo;re trying to achieve and we&rsquo;ll point you in the right direction.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <Link href="/contact" className="btn btn-accent">
                Talk to us
              </Link>
              <Link href="/properties" className="btn btn-outline-light">
                Browse properties
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </>
  );
}
