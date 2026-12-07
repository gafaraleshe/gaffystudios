"use client";

import Link from "next/link";
/*
 * Shared header + footer. Wordmark top-left, lowercase section nav and
 * social icons on the right; a full-screen menu on small screens.
 */

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { InstagramIcon, YouTubeIcon } from "@/components/LinkIcons";
import { INSTAGRAM_URL, YOUTUBE_URL, sections } from "@/lib/work";

const NAV = [
  ...sections.map(s => ({ href: `/${s.slug}`, label: s.label })),
  { href: "/stills", label: "stills" },
  { href: "/contact", label: "info / contact" },
];

function Socials() {
  return (
    <div className="flex items-center gap-4">
      <a
        href={INSTAGRAM_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="Instagram"
        className="text-white transition-opacity hover:opacity-60 [&_svg]:h-[17px] [&_svg]:w-[17px]"
      >
        <InstagramIcon />
      </a>
      <a
        href={YOUTUBE_URL}
        target="_blank"
        rel="noreferrer"
        aria-label="YouTube"
        className="text-white transition-opacity hover:opacity-60 [&_svg]:h-[19px] [&_svg]:w-[19px]"
      >
        <YouTubeIcon />
      </a>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="flex items-center justify-between px-4 py-8 sm:px-[15px] md:py-11">
      <Link
        href="/"
        className="font-wordmark text-[24px] font-medium uppercase leading-none tracking-[0.01em] text-white sm:text-[29px]"
      >
        Gaffy Studios
      </Link>

      <div className="hidden items-center gap-[19px] lg:flex">
        <nav className="flex items-center gap-[19px]">
          {NAV.map(n => {
            const active = pathname === n.href;
            return (
              <a
                key={n.href}
                href={n.href}
                aria-current={active ? "page" : undefined}
                className={`border-b pb-0.5 text-[13.7px] text-white transition-colors ${
                  active
                    ? "border-white"
                    : "border-transparent hover:border-white/60"
                }`}
              >
                {n.label}
              </a>
            );
          })}
        </nav>
        <Socials />
      </div>

      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="flex h-10 w-10 flex-col items-end justify-center gap-[6px] lg:hidden"
      >
        <i className="block h-px w-7 bg-white" />
        <i className="block h-px w-7 bg-white" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className="fixed inset-0 z-50 flex flex-col bg-black lg:hidden"
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="absolute right-4 top-7 h-10 w-10 text-3xl font-light leading-none text-white"
          >
            ×
          </button>
          <nav className="m-auto flex flex-col items-center gap-6">
            {NAV.map(n => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="text-[22px] text-white"
              >
                {n.label}
              </a>
            ))}
          </nav>
          <div className="flex justify-center pb-12">
            <Socials />
          </div>
        </div>
      )}
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-24 flex flex-col items-center gap-5 px-4 pb-12 text-center">
      <Socials />
      <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1 text-[11px] text-white/50">
        <span>© {new Date().getFullYear()} Gaffy Studios Ltd</span>
        <Link href="/links" className="transition-colors hover:text-white">
          links
        </Link>
        <Link href="/faq" className="transition-colors hover:text-white">
          faq
        </Link>
        <Link href="/terms" className="transition-colors hover:text-white">
          terms
        </Link>
      </div>
    </footer>
  );
}

/** Header + footer around a page's content. */
export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <SiteHeader />
      {children}
      <SiteFooter />
    </div>
  );
}
