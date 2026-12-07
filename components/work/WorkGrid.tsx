/*
 * Three-up grid of 16:9 stills, each linking to its project page, with the
 * title (and "dir NAME" when there is one) underneath.
 */

import { coverOf, type Project } from "@/lib/work";

export function WorkGrid({ items }: { items: Project[] }) {
  return (
    <ul className="grid grid-cols-1 gap-x-[3px] gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(p => {
        const cover = coverOf(p);
        return (
          <li key={p.slug}>
            <a href={`/work/${p.slug}`} className="group block">
              <div className="aspect-video overflow-hidden bg-neutral-900">
                {cover && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={cover}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-opacity duration-500 group-hover:opacity-75"
                  />
                )}
              </div>
              <div className="mt-5 flex justify-between gap-4 text-[13.7px] text-white">
                <span>{p.title}</span>
                {p.director && (
                  <span className="shrink-0">
                    dir {p.director.toUpperCase()}
                  </span>
                )}
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function ComingSoon({ children }: { children: React.ReactNode }) {
  return (
    <p className="pb-16 pt-6 text-center text-[13.7px] text-white/60">{children}</p>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h1 className="mb-8 mt-10 text-center text-[13.7px] font-normal uppercase tracking-[0.02em] text-white md:mt-20">
      {children}
    </h1>
  );
}
