import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import { CONTACTS, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Maidabo Foundation — Fatouma Moussa Ibrahim and Aliyu Isyaku Ibrahim. Email and phone details for enquiries and support.",
  openGraph: {
    title: `Contact Us | ${SITE.name}`,
    description:
      "Get in touch with Maidabo Foundation about programmes, volunteering, or donations.",
    images: [
      {
        url: "/pic/mum.jpeg",
        alt: "Fatouma Moussa Ibrahim of Maidabo Foundation",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact us"
        description="We would love to hear from you about our programmes, volunteering, or how you can give."
        imageSrc="/pic/IMG_0005.JPG"
        imageAlt="Community members at a Maidabo Foundation outreach activity"
      />

      <FadeIn as="section" className="section-space">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold text-navy-deep sm:text-4xl">
              Reach our team
            </h2>
            <p className="mt-3 text-lg text-ink-muted">
              Real people behind the foundation — ready to connect.
            </p>
          </div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-6 sm:mt-14 sm:gap-10 md:grid-cols-2">
            {CONTACTS.map((person) => (
              <article
                key={person.email + person.name}
                className="overflow-hidden rounded-[1.5rem] bg-white/80 shadow-soft ring-1 ring-navy/5 sm:rounded-[1.75rem]"
              >
                <div className="relative aspect-[4/5] max-h-[420px] sm:max-h-none">
                  <Image
                    src={person.image}
                    alt={person.imageAlt}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                </div>
                <div className="space-y-4 p-5 sm:p-7">
                  <h3 className="font-serif text-xl font-semibold text-navy-deep sm:text-2xl">
                    {person.name}
                  </h3>
                  <p>
                    <span className="block text-sm font-medium uppercase tracking-wide text-ink-light">
                      Email
                    </span>
                    <a
                      href={`mailto:${person.email}`}
                      className="inline-flex min-h-[44px] items-center break-all text-base text-navy transition hover:text-leaf sm:text-lg"
                    >
                      {person.email}
                    </a>
                  </p>
                  <p>
                    <span className="block text-sm font-medium uppercase tracking-wide text-ink-light">
                      Phone
                    </span>
                    <a
                      href={person.phoneHref}
                      className="inline-flex min-h-[44px] items-center text-base text-navy transition hover:text-leaf sm:text-lg"
                    >
                      {person.phone}
                    </a>
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mx-auto mt-12 max-w-lg text-center text-sm text-ink-light">
            {SITE.name} · Registration {SITE.registration}
          </p>
        </div>
      </FadeIn>
    </>
  );
}
