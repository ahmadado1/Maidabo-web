import type { Metadata } from "next";
import Image from "next/image";
import DonateCta from "@/components/DonateCta";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import { ABOUT, GALLERY, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Maidabo Foundation is a community-driven initiative supporting widows and orphans of Africa, with work in Nigeria since 2018 and Niger.",
  openGraph: {
    title: `About Us | ${SITE.name}`,
    description:
      "Supporting widows and orphans of Africa through food supplies and empowerment for economic independence.",
    images: [
      {
        url: "/pic/mum.jpeg",
        alt: "Fatouma Moussa Ibrahim of Maidabo Foundation",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About us"
        description="A community-driven foundation supporting widows and orphans of Africa."
        imageSrc="/pic/maidabopic/image4.jpeg"
        imageAlt="Women receiving help through Maidabo Foundation programmes"
      />

      <FadeIn as="section" className="section-space">
        <div className="container-page grid items-center gap-12 lg:grid-cols-2">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-soft sm:aspect-[5/6]">
            <Image
              src="/pic/mum.jpeg"
              alt="Portrait of Fatouma Moussa Ibrahim"
              fill
              className="object-cover object-top"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <h2 className="font-serif text-3xl font-semibold text-navy-deep sm:text-4xl">
              Who we are
            </h2>
            <div className="mt-6 space-y-5">
              {ABOUT.paragraphs.map((p) => (
                <p key={p} className="prose-warm">
                  {p}
                </p>
              ))}
            </div>
            <p className="mt-8 rounded-soft bg-sun-soft px-5 py-4 text-base font-medium text-navy-deep ring-1 ring-sun/30">
              Registration number: {SITE.registration}
            </p>
          </div>
        </div>
      </FadeIn>

      <FadeIn as="section" className="section-space bg-white/40">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold text-navy-deep sm:text-4xl">
              How we work
            </h2>
          </div>
          <div className="mx-auto mt-10 max-w-prose space-y-5 text-center">
            {ABOUT.workBlurb.map((p) => (
              <p key={p} className="prose-warm mx-auto">
                {p}
              </p>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl rounded-soft bg-leaf-soft px-6 py-5 text-center text-lg text-navy-deep ring-1 ring-leaf/20">
            {ABOUT.empowermentNote}
          </p>
        </div>
      </FadeIn>

      <FadeIn as="section" className="section-space">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold text-navy-deep sm:text-4xl">
              Moments from our work
            </h2>
            <p className="mt-3 text-lg text-ink-muted">
              {ABOUT.captions[0]}
            </p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY.map((item) => (
              <figure
                key={item.src}
                className="overflow-hidden rounded-soft bg-white/50 shadow-soft"
              >
                <div className="relative aspect-[4/3]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                {item.caption && (
                  <figcaption className="px-4 py-3 text-sm text-ink-muted">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </FadeIn>

      <DonateCta
        title="There is blessing in giving"
        body="As you give, you get. Join us in supporting widows, orphans, and families who need it most."
      />
    </>
  );
}
