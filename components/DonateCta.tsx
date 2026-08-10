import Link from "next/link";
import FadeIn from "@/components/FadeIn";

type Props = {
  title?: string;
  body?: string;
};

export default function DonateCta({
  title = "Give with care",
  body = "There is blessing in giving. Your support helps widows, orphans, and families through food distribution and empowerment programmes.",
}: Props) {
  return (
    <FadeIn as="section" className="section-space">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-navy via-navy-soft to-leaf px-5 py-10 text-center text-white shadow-soft sm:rounded-[2rem] sm:px-14 sm:py-14">
          <div
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sun/25 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-20 -left-10 h-48 w-48 rounded-full bg-sky/30 blur-2xl"
            aria-hidden="true"
          />
          <h2 className="relative font-serif text-2xl font-semibold sm:text-4xl">
            {title}
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-base leading-relaxed text-white/90 sm:mt-4 sm:text-lg">
            {body}
          </p>
          <div className="relative mx-auto mt-7 flex w-full max-w-md flex-col items-stretch gap-3 sm:mt-8 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
            <Link href="/donate" className="btn-sun">
              Donate now
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border-2 border-white/40 px-7 py-3.5 text-base font-semibold text-white transition active:scale-[0.98] hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Get in touch
            </Link>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}
