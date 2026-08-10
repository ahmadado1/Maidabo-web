import Image from "next/image";
import FadeIn from "@/components/FadeIn";

type Props = {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
};

export default function PageHero({
  title,
  description,
  imageSrc,
  imageAlt,
}: Props) {
  return (
    <section className="relative min-h-[48dvh] overflow-hidden sm:min-h-[58vh]">
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        priority
        className="object-cover object-center"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/90 via-navy-deep/50 to-navy-deep/30" />
      <div className="container-page relative flex min-h-[48dvh] flex-col justify-end pb-10 pt-20 sm:min-h-[58vh] sm:pb-16 sm:pt-28">
        <FadeIn>
          <h1 className="max-w-3xl font-serif text-3xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-white/90 sm:mt-4 sm:text-xl">
            {description}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
