import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DonateCta from "@/components/DonateCta";
import FadeIn from "@/components/FadeIn";
import HeroSlideshow from "@/components/HeroSlideshow";
import {
  GALLERY,
  HOME_HERO_IMAGE,
  HOME_HERO_SLIDES,
  IMPACT_STATS,
  PROGRAMS,
  SITE,
} from "@/lib/content";

export const metadata: Metadata = {
  title: "Home",
  description: SITE.mission,
  openGraph: {
    title: `${SITE.name} — Home`,
    description: SITE.mission,
    images: [
      {
        url: HOME_HERO_IMAGE.src,
        alt: HOME_HERO_IMAGE.alt,
      },
    ],
  },
};

export default function HomePage() {
  const galleryPreview = GALLERY.slice(0, 8);

  return (
    <>
      {/* Hero — full-bleed people photography */}
      <section className="relative min-h-[85dvh] overflow-hidden sm:min-h-[92vh]">
        {/* Photos sliding to the left every few seconds (swipe / arrows / dots too) */}
        <HeroSlideshow slides={HOME_HERO_SLIDES} />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/55 to-navy-deep/25 sm:bg-gradient-to-r sm:from-navy-deep/80 sm:via-navy-deep/55 sm:to-transparent" />

        {/* Text over the photos: lets swipes pass through to the slideshow, except on the buttons */}
        <div className="container-page pointer-events-none relative z-10 flex min-h-[85dvh] flex-col justify-end pb-12 pt-24 sm:min-h-[92vh] sm:pb-24 sm:pt-28">
          <div className="max-w-2xl">
            <p className="font-serif text-2xl font-semibold tracking-tight text-sun sm:text-4xl md:text-5xl">
              {SITE.name}
            </p>
            <h1 className="mt-3 font-serif text-[1.65rem] font-semibold leading-snug text-white sm:mt-5 sm:text-4xl md:text-[2.75rem] md:leading-tight">
              Improving lives for widows, orphans, and underserved communities
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:mt-5 sm:text-xl">
              {SITE.mission}
            </p>
            <div className="pointer-events-auto mt-7 flex w-full max-w-sm flex-col gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:gap-4">
              <Link href="/donate" className="btn-sun">
                Donate
              </Link>
              <Link
                href="/about"
                className="btn-secondary border-white/35 bg-white/10 text-white hover:bg-white/20"
              >
                Our story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact stats — placeholders */}
      <FadeIn as="section" className="section-space">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold text-navy-deep sm:text-4xl">
              Our impact
            </h2>
            <p className="mt-3 text-lg text-ink-muted">
              Figures we are gathering — our work continues in Nigeria and Niger.
            </p>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-6 lg:grid-cols-4">
            {IMPACT_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-soft bg-white/70 px-3 py-5 text-center shadow-soft ring-1 ring-navy/5 sm:px-6 sm:py-8"
              >
                <dt className="text-[0.7rem] font-medium uppercase tracking-wide text-ink-light sm:text-sm">
                  {stat.label}
                </dt>
                <dd className="mt-2 font-serif text-2xl font-semibold text-navy sm:mt-3 sm:text-4xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </FadeIn>

      {/* Programmes */}
      <FadeIn as="section" className="section-space bg-white/40">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold text-navy-deep sm:text-4xl">
              Our programmes
            </h2>
            <p className="mt-3 text-lg text-ink-muted">
              Education, health, and empowerment — the pillars of our mission.
            </p>
          </div>
          <div className="mt-8 grid gap-5 sm:mt-12 sm:gap-8 md:grid-cols-3">
            {PROGRAMS.map((program) => (
              <article
                key={program.slug}
                className="group flex flex-col overflow-hidden rounded-[1.5rem] bg-sand shadow-soft ring-1 ring-navy/5 sm:rounded-[1.75rem]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.imageAlt}
                    fill
                    className="object-cover transition duration-500 group-hover:scale-[1.03]"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <h3 className="font-serif text-xl font-semibold text-navy-deep sm:text-2xl">
                    {program.title}
                  </h3>
                  <p className="mt-2 flex-1 text-base leading-relaxed text-ink-muted sm:mt-3">
                    {program.summary}
                  </p>
                  <Link
                    href="/programs"
                    className="mt-4 inline-flex min-h-[44px] items-center text-base font-semibold text-leaf transition hover:text-navy sm:mt-5"
                  >
                    Learn more
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </FadeIn>

      {/* Photo gallery */}
      <FadeIn as="section" className="section-space">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-3xl font-semibold text-navy-deep sm:text-4xl">
              In the community
            </h2>
            <p className="mt-3 text-lg text-ink-muted">
              Empowerment and food distribution in Kano, Nigeria — and beyond.
            </p>
          </div>
          <div className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
            {galleryPreview.map((item) => (
              <figure
                key={item.src}
                className="mb-4 break-inside-avoid overflow-hidden rounded-soft"
              >
                <div className="relative aspect-[4/5] w-full sm:aspect-auto">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={800}
                    height={1000}
                    className="h-auto w-full rounded-soft object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                {item.caption && (
                  <figcaption className="mt-2 px-1 text-sm text-ink-light">
                    {item.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/about" className="btn-secondary">
              See more of our work
            </Link>
          </div>
        </div>
      </FadeIn>

      <DonateCta />
    </>
  );
}
