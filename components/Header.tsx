"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/content";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-navy/10 bg-sand/95 pt-[var(--safe-top)] backdrop-blur-md supports-[backdrop-filter]:bg-sand/85">
      <div className="container-page flex items-center justify-between gap-3 py-2.5 sm:gap-4 sm:py-4">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 sm:gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/pic/project.png"
            alt="Maidabo Foundation logo"
            width={52}
            height={52}
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-sun/70 sm:h-14 sm:w-14"
            priority
          />
          <span className="truncate font-serif text-lg font-semibold tracking-tight text-navy-deep sm:text-2xl">
            {SITE.name}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
          {NAV.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-full px-4 py-2.5 text-base transition ${
                  active
                    ? "bg-navy text-white"
                    : "text-ink-muted hover:bg-white/70 hover:text-navy-deep"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-navy/15 bg-white/90 text-navy md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-navy/10 bg-sand transition-[max-height,opacity] duration-300 ease-out md:hidden ${
          open ? "max-h-[80dvh] opacity-100" : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav
          className="safe-bottom px-4 pb-4 pt-2"
          aria-label="Mobile"
          aria-hidden={!open}
        >
          <ul className="flex flex-col gap-1">
            {NAV.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`block rounded-soft px-4 py-3.5 text-lg ${
                      active
                        ? "bg-navy text-white"
                        : "text-ink-muted active:bg-white/80"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="pt-2">
              <Link
                href="/donate"
                onClick={() => setOpen(false)}
                className="btn-sun"
              >
                Donate
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
