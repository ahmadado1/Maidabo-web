import Image from "next/image";
import Link from "next/link";
import { CONTACTS, NAV, SITE } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  const primary = CONTACTS[0];

  return (
    <footer className="mt-auto border-t border-navy/10 bg-navy-deep text-white">
      <div className="container-page grid gap-8 py-10 sm:gap-10 sm:py-14 sm:grid-cols-2 lg:grid-cols-3">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Image
              src="/pic/project.png"
              alt="Maidabo Foundation logo"
              width={48}
              height={48}
              className="h-11 w-11 rounded-full object-cover ring-2 ring-sun/60 sm:h-12 sm:w-12"
            />
            <p className="font-serif text-xl font-semibold sm:text-2xl">
              {SITE.name}
            </p>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-white/80 sm:text-base">
            Supporting widows and orphans through education, health, and
            empowerment — starting in Nigeria and Niger.
          </p>
          <p className="text-sm font-medium text-sun">
            Registration: {SITE.registration}
          </p>
        </div>

        <div>
          <p className="mb-3 font-serif text-lg text-white sm:text-xl">
            Explore
          </p>
          <ul className="grid grid-cols-2 gap-2 text-white/80 sm:block sm:space-y-2 sm:grid-cols-none">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-[40px] items-center transition hover:text-sun"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="mb-3 font-serif text-lg text-white sm:text-xl">
            Contact
          </p>
          <ul className="space-y-2 text-sm text-white/80 sm:text-base">
            <li>{primary.name}</li>
            <li>
              <a
                href={`mailto:${primary.email}`}
                className="break-all transition hover:text-sun"
              >
                {primary.email}
              </a>
            </li>
            <li>
              <a
                href={primary.phoneHref}
                className="transition hover:text-sun"
              >
                {primary.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page safe-bottom flex flex-col gap-2 py-5 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between sm:text-sm">
          <p>
            &copy; {year} {SITE.name}. All rights reserved.
          </p>
          <p>Registered charity · {SITE.registration}</p>
        </div>
      </div>
    </footer>
  );
}
