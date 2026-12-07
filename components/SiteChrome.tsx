/*
 * The plain page every route uses, matching gafaraleshe.com: the GS
 * monogram and a short mono nav on the grid, a big display title, one line
 * under it, then the page's rows. Row/Rows are the list style.
 */

import Link from "next/link";

const ITEM =
  "rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-white/70 transition-colors hover:text-white";

export function SiteNav({ className = "max-w-2xl" }: { className?: string }) {
  return (
    <nav
      aria-label="Site"
      className={`mx-auto mb-5 flex items-center justify-between px-1 sm:mb-8 ${className}`}
    >
      <Link
        href="/"
        className="font-mono text-[12px] font-semibold uppercase tracking-[0.2em] text-white"
      >
        GS
      </Link>
      <div className="flex items-center gap-1">
        <Link href="/stills" className={ITEM}>
          Stills
        </Link>
        <Link href="/contact" className={ITEM}>
          Contact
        </Link>
        <Link
          href="/links"
          className="rounded-full border border-white/25 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.15em] text-white transition-colors hover:bg-white/10"
        >
          Links ↗
        </Link>
      </div>
    </nav>
  );
}

export function SiteFooter({ className = "max-w-2xl" }: { className?: string }) {
  return (
    <footer
      className={`mx-auto mt-16 flex flex-wrap items-center justify-between gap-2 px-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/50 ${className}`}
    >
      <span>© {new Date().getFullYear()} Gaffy Studios Ltd</span>
      <span className="flex gap-4">
        <Link href="/faq" className="transition-colors hover:text-white">
          FAQ
        </Link>
        <Link href="/terms" className="transition-colors hover:text-white">
          Terms
        </Link>
      </span>
    </footer>
  );
}

export function SimplePage({
  title,
  intro,
  wide = false,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  /** Widen the content (not the nav) for image grids. */
  wide?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className="min-h-screen px-4 py-5 sm:px-8 sm:py-8">
      <SiteNav />
      <main
        className={`mx-auto px-1 pb-6 pt-6 ${wide ? "max-w-6xl" : "max-w-2xl"}`}
      >
        <div className={wide ? "mx-auto max-w-2xl px-1" : ""}>
          <h1 className="font-display text-4xl font-extrabold uppercase tracking-tight text-white sm:text-5xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-3 max-w-md font-mono text-[13px] leading-relaxed text-white/60">
              {intro}
            </p>
          )}
        </div>
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

export function Rows({ children }: { children: React.ReactNode }) {
  return (
    <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
      {children}
    </ul>
  );
}

export function Row({
  label,
  detail,
  href,
  aside,
}: {
  label: string;
  detail?: string;
  href?: string;
  aside?: React.ReactNode;
}) {
  const external = /^(https?:|mailto:|tel:)/.test(href ?? "");
  const body = (
    <>
      <div className="min-w-0">
        <p className="font-mono text-[13px] font-semibold uppercase tracking-wide text-white">
          {label}
        </p>
        {detail && (
          <p className="truncate font-mono text-[11px] text-white/50">
            {detail}
          </p>
        )}
      </div>
      {aside ??
        (href && (
          <span className="font-mono text-[11px] text-white/40 transition-colors group-hover:text-white">
            ↗
          </span>
        ))}
    </>
  );
  return (
    <li>
      {href ? (
        <a
          href={href}
          target={external && !href.startsWith("mailto") ? "_blank" : undefined}
          rel={external ? "noreferrer" : undefined}
          className="group flex items-center justify-between gap-4 py-4"
        >
          {body}
        </a>
      ) : (
        <div className="flex items-center justify-between gap-4 py-4">
          {body}
        </div>
      )}
    </li>
  );
}
