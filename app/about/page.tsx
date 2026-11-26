import type { Metadata } from "next";
import Image from "next/image";
import { Shield, Heart, Users, Award, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import Reveal from "@/components/ui/Reveal";
import Chatbot from "@/components/chatbot/Chatbot";
import { ADDRESS, EMAIL, PHONES, whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Mides Global Realtors: building dreams, facilitating futures, and guarding the essence of home. Meet Anu, founder and CEO.",
};

const values = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We operate with honesty and transparency in every transaction",
  },
  {
    icon: Heart,
    title: "Compassion",
    description: "We care about finding you the perfect home, not just making a sale",
  },
  {
    icon: Users,
    title: "Client First",
    description: "Your needs and preferences guide everything we do",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "5+ years of proven experience and successful transactions",
  },
];

const locations = [
  "Lekki",
  "Victoria Island",
  "Ikoyi",
  "Ajah",
  "Ibeju Lekki",
  "Epe",
  "Ikorodu",
  "Ogun State",
  "Abuja",
  "Osun",
  "Ibadan",
  "Asaba",
];

export default function AboutPage() {
  return (
    <>
      <Navbar variant="transparent" />

      <main>
        <PageHeader
          eyebrow="About us"
          title="About Mides Global Realtors"
          description="Building dreams, facilitating futures, and guarding the essence of home."
        />

        {/* Philosophy */}
        <section className="bg-paper py-20 md:py-28">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <p className="eyebrow">Our philosophy</p>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-8">
              <p className="font-serif text-3xl font-medium leading-snug md:text-4xl">
                In a city where the real estate market is often seen as a cutthroat business, Mides
                Global Realtors stands out as a beacon of integrity and compassion. We are a builder of
                dreams, a facilitator of futures, and above all, a true guardian of the essence of home.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Values */}
        <section className="bg-white py-20 md:py-28">
          <div className="wrap">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">What guides us</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
                Our core values
              </h2>
            </Reveal>

            <div className="mt-14 grid border-t border-line sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value, i) => (
                <Reveal
                  key={value.title}
                  delay={i * 0.08}
                  className="border-b border-line py-10 sm:px-6 sm:first:pl-0 lg:border-b-0 lg:border-l lg:first:border-l-0"
                >
                  <value.icon className="h-8 w-8 text-accent" strokeWidth={1.5} />
                  <h3 className="mt-6 font-serif text-3xl font-semibold">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{value.description}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Transparency */}
        <section className="bg-sand py-20 md:py-28">
          <div className="wrap grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <p className="eyebrow">Our promise</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight">Transparency first</h2>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-8">
              <p className="text-lg leading-relaxed text-ink/80">
                Transparency is a cornerstone of Mides Global Realtors philosophy. We maintain open and
                honest communication with clients, ensuring they are well-informed throughout every step
                of the real estate process. This commitment to transparency builds trust and fosters
                long-term relationships with clients.
              </p>
            </Reveal>
          </div>
        </section>

        {/* Meet Anu */}
        <section className="bg-paper py-20 md:py-28">
          <div className="wrap grid items-center gap-14 md:grid-cols-2 lg:gap-24">
            <Reveal className="relative mx-auto w-full max-w-md md:max-w-none">
              <div
                className="absolute -bottom-4 -right-4 h-full w-full border border-accent"
                aria-hidden
              />
              <div className="relative aspect-[4/5] overflow-hidden bg-sand">
                <Image
                  src="/images/anu.jpg"
                  alt="Anu, Founder and CEO of Mides Global Realtors"
                  fill
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="object-cover object-top"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow">Founder &amp; CEO</p>
              <h2 className="mt-3 font-serif text-5xl font-semibold leading-tight md:text-6xl">Meet Anu</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink/80">
                With over 5 years of experience in Lagos real estate, Anu has helped countless families
                find their dream homes and secure profitable investments.
              </p>
              <p className="mt-6 border-l-2 border-accent pl-5 font-serif text-2xl leading-snug">
                &ldquo;Your trusted partner in finding the perfect home&rdquo;
              </p>

              <ul className="mt-8 space-y-3 text-sm">
                <li className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-accent" />
                  {ADDRESS}
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-accent" />
                  <span>
                    {PHONES.map((p, i) => (
                      <span key={p.tel}>
                        {i > 0 && " / "}
                        <a href={`tel:${p.tel}`} className="transition-colors hover:text-accent-dark">
                          {p.display}
                        </a>
                      </span>
                    ))}
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-accent" />
                  <a href={`mailto:${EMAIL}`} className="break-all transition-colors hover:text-accent-dark">
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>
        </section>

        {/* Areas */}
        <section className="bg-ink py-20 text-white md:py-28">
          <div className="wrap">
            <Reveal className="max-w-2xl">
              <p className="eyebrow text-accent-light">Where we work</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight md:text-5xl">
                Areas we cover
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <ul className="mt-12 grid border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
                {locations.map((location) => (
                  <li
                    key={location}
                    className="border-b border-white/15 py-5 font-serif text-2xl font-semibold"
                  >
                    {location}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-paper py-24 text-center md:py-32">
          <Reveal className="wrap max-w-3xl">
            <h2 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">
              Ready to find your dream home?
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-muted">
              Let&rsquo;s work together to find the perfect property for you.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-9 bg-whatsapp text-ink hover:brightness-95"
            >
              <MessageCircle className="h-4 w-4" />
              Contact Anu today
            </a>
          </Reveal>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </>
  );
}
