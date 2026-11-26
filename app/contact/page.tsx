import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PageHeader from "@/components/ui/PageHeader";
import Chatbot from "@/components/chatbot/Chatbot";
import ContactForm from "@/components/contact/ContactForm";
import { ADDRESS, EMAIL, HOURS, PHONES, whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Anu at Mides Global Realtors for all your real estate needs in Lagos. Call, email or chat on WhatsApp.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default async function ContactPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const rawProperty = Array.isArray(params.property) ? params.property[0] : params.property;
  const property = rawProperty?.slice(0, 120);
  const defaultMessage = property ? `I'd like to arrange a viewing of "${property}".` : "";

  return (
    <>
      <Navbar variant="transparent" />

      <main>
        <PageHeader
          eyebrow="Contact"
          title="Get in touch"
          description="Get in touch with Anu for all your real estate needs."
        />

        <section className="bg-paper py-20 md:py-28">
          <div className="wrap grid gap-16 lg:grid-cols-5 lg:gap-24">
            {/* Details */}
            <div className="lg:col-span-2">
              <p className="eyebrow">Reach us</p>
              <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight">Talk to Anu directly</h2>

              <ul className="mt-10 divide-y divide-line border-y border-line">
                <li className="flex gap-4 py-5">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="eyebrow">Phone</p>
                    {PHONES.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`} className="mt-1 block transition-colors hover:text-accent-dark">
                        {p.display}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex gap-4 py-5">
                  <Mail className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="eyebrow">Email</p>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="mt-1 block break-all transition-colors hover:text-accent-dark"
                    >
                      {EMAIL}
                    </a>
                  </div>
                </li>
                <li className="flex gap-4 py-5">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="eyebrow">Office</p>
                    <p className="mt-1">{ADDRESS}</p>
                  </div>
                </li>
                <li className="flex gap-4 py-5">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" />
                  <div>
                    <p className="eyebrow">Working hours</p>
                    {HOURS.map((h) => (
                      <p key={h.days} className="mt-1">
                        {h.days}: {h.time}
                      </p>
                    ))}
                  </div>
                </li>
              </ul>

              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn mt-8 w-full bg-whatsapp text-ink hover:brightness-95"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Form */}
            <div className="border border-line bg-white p-6 md:p-10 lg:col-span-3">
              <p className="eyebrow">Send a message</p>
              <h2 className="mb-8 mt-3 font-serif text-4xl font-semibold leading-tight">
                How can we help?
              </h2>
              <ContactForm defaultMessage={defaultMessage} />
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <Chatbot />
    </>
  );
}
