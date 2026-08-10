import type { Metadata } from "next";
import Image from "next/image";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import { DONATION, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Donate",
  description:
    "Support Maidabo Foundation via Mobile Money (Niger) or PayPal. Donations fund food distribution, empowerment, and community programmes.",
  openGraph: {
    title: `Donate | ${SITE.name}`,
    description: DONATION.intro,
    images: [
      {
        url: "/pic/maidabopic/image3.jpeg",
        alt: "Community food and empowerment distribution supported by donations",
      },
    ],
  },
};

export default function DonatePage() {
  return (
    <>
      <PageHero
        title="Support Maidabo Foundation"
        description={DONATION.intro}
        imageSrc="/pic/maidabopic/image3.jpeg"
        imageAlt="Women at an empowerment and food distribution activity in Kano"
      />

      <FadeIn as="section" className="section-space">
        <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-navy-deep sm:text-4xl">
              Where your money goes
            </h2>
            <p className="mt-5 prose-warm">{DONATION.whereItGoes}</p>
            <p className="mt-5 prose-warm">
              We believe no one deserves to go to bed hungry. There is blessing
              in giving — and as you give, you get.
            </p>

            <div className="relative mt-10 aspect-[16/10] overflow-hidden rounded-[1.75rem] shadow-soft">
              <Image
                src="/pic/maidabopic/image1.jpeg"
                alt="A foundation representative with a woman receiving food aid during a distribution"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 55vw"
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-[1.75rem] bg-white/80 p-7 shadow-soft ring-1 ring-navy/5 sm:p-8">
              <h3 className="font-serif text-2xl font-semibold text-navy">
                Mobile Money (Niger)
              </h3>
              <ul className="mt-6 space-y-4">
                {DONATION.mobileMoney.map((method) => (
                  <li
                    key={method.provider}
                    className="rounded-soft bg-sand px-5 py-4"
                  >
                    <p className="text-sm font-semibold uppercase tracking-wide text-ink-light">
                      {method.provider}
                    </p>
                    <p className="mt-1 font-serif text-2xl font-semibold text-navy">
                      {method.detail}
                    </p>
                    <p className="mt-1 text-base text-ink-muted">
                      {method.accountName}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.75rem] bg-navy p-7 text-white shadow-soft sm:p-8">
              <h3 className="font-serif text-2xl font-semibold">
                Donate via PayPal
              </h3>
              <p className="mt-3 text-base leading-relaxed text-white/85">
                Prefer online giving? You can donate securely through PayPal.
              </p>
              <a
                href={SITE.paypalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-sun mt-6"
              >
                Donate via PayPal
              </a>
            </div>

            <p className="text-center text-sm text-ink-light">
              Registered charity · {SITE.registration}
            </p>
          </div>
        </div>
      </FadeIn>
    </>
  );
}
