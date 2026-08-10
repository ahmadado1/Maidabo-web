import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DonateCta from "@/components/DonateCta";
import FadeIn from "@/components/FadeIn";
import PageHero from "@/components/PageHero";
import { PROGRAMS, SITE } from "@/lib/content";

export const metadata: Metadata = {
  title: "Programs",
  description:
    "Maidabo Foundation programmes in education, health, and empowerment — supporting widows, orphans, and underserved communities in Nigeria and Niger.",
  openGraph: {
    title: `Programs | ${SITE.name}`,
    description:
      "Education, health, and empowerment programmes for widows, orphans, and families.",
    images: [
      {
        url: "/pic/maidabopic/image1.jpeg",
        alt: "Food and empowerment distribution with Maidabo Foundation",
      },
    ],
  },
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        title="Our programmes"
        description="Through education, health, and empowerment, we aim to make a lasting impact."
        imageSrc="/pic/maidabopic/image8.jpeg"
        imageAlt="Women receiving support during a Maidabo Foundation programme"
      />

      <section className="section-space">
        <div className="container-page space-y-20">
          {PROGRAMS.map((program, index) => {
            const reverse = index % 2 === 1;
            return (
              <FadeIn
                key={program.slug}
                as="article"
                className={`grid items-center gap-10 lg:grid-cols-2 ${
                  reverse ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-soft">
                  <Image
                    src={program.image}
                    alt={program.imageAlt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-leaf">
                    Programme
                  </p>
                  <h2 className="mt-2 font-serif text-3xl font-semibold text-navy-deep sm:text-4xl">
                    {program.title}
                  </h2>
                  <p className="mt-5 prose-warm">{program.body}</p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <FadeIn as="section" className="pb-8">
        <div className="container-page text-center">
          <p className="prose-warm mx-auto">
            Want to help us deliver these programmes? Your donation goes toward
            food distribution, empowerment for widows and single mothers, and
            community support in Nigeria and Niger.
          </p>
          <Link href="/donate" className="btn-primary mt-8">
            Support our programmes
          </Link>
        </div>
      </FadeIn>

      <DonateCta />
    </>
  );
}
