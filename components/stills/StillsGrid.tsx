"use client";

/*
 * Stills — every set, grouped by kind of shoot, as a quiet masonry of
 * frames. A click opens the fullscreen viewer on that frame.
 */

import { useState } from "react";
import { framesOf, portfolio } from "@/lib/photography";
import { Viewer, buildSlides } from "./Viewer";

export function StillsGrid({
  limit,
  categories = portfolio,
}: {
  /** Frames per category (all when unset). */
  limit?: number;
  categories?: typeof portfolio;
}) {
  const [open, setOpen] = useState<{ slug: string; index: number } | null>(
    null
  );

  const openAt = (slug: string, code: string, n: number) => {
    const category = portfolio.find(c => c.slug === slug);
    if (!category) return;
    const index = buildSlides(category).findIndex(
      s => s.code === code && s.n === n
    );
    setOpen({ slug, index: Math.max(0, index) });
  };

  return (
    <>
      <div className="space-y-14">
        {categories.map(category => {
          const frames = category.posts.flatMap(post =>
            framesOf(post)
              .filter(f => !f.video)
              .map(f => ({ ...f, post }))
          );
          const shown = limit ? frames.slice(0, limit) : frames;
          return (
            <section key={category.slug} aria-labelledby={`s-${category.slug}`}>
              <h2
                id={`s-${category.slug}`}
                className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white/60"
              >
                {category.title}
              </h2>
              <div className="columns-2 gap-[3px] md:columns-3 lg:columns-4 [&>*]:mb-[3px] [&>*]:break-inside-avoid">
                {shown.map(f => (
                  <button
                    key={`${f.post.code}-${f.n}`}
                    type="button"
                    onClick={() => openAt(category.slug, f.post.code, f.n)}
                    aria-label={`${f.post.title}, frame ${f.n}`}
                    className="group block w-full overflow-hidden bg-neutral-900"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={f.sm}
                      alt=""
                      width={f.w}
                      height={f.h}
                      loading="lazy"
                      className="h-auto w-full transition-opacity duration-500 group-hover:opacity-75"
                    />
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
      {open && <Viewer start={open} onClose={() => setOpen(null)} />}
    </>
  );
}
