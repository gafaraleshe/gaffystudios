import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/SiteChrome";
import { embedUrl, projectOf, sectionOf, work } from "@/lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  // A placeholder keeps the route buildable while there are no projects.
  return work.length
    ? work.map(p => ({ slug: p.slug }))
    : [{ slug: "_" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projectOf(slug);
  return { title: p ? `${p.title} — GAFFY STUDIOS` : "GAFFY STUDIOS" };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projectOf(slug);
  if (!p) notFound();
  const src = embedUrl(p.video);
  const section = sectionOf(p.section);
  const credits: [string, string][] = [
    ...(p.director ? [["director", p.director] as [string, string]] : []),
    ...(p.credits ?? []),
  ];

  return (
    <Shell>
      <main className="mx-auto max-w-[1100px] px-4 sm:px-[15px]">
        <div className="mt-4 aspect-video w-full bg-neutral-950 md:mt-12">
          {src && (
            <iframe
              src={src}
              title={p.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="h-full w-full"
            />
          )}
        </div>

        <h1 className="mt-10 text-center text-[13.7px] font-normal uppercase text-white">
          {p.title}
        </h1>

        {credits.length > 0 && (
          <dl className="mx-auto mt-8 max-w-md space-y-1.5 text-center text-[12px] text-white">
            {credits.map(([label, value]) => (
              <div key={label}>
                <dt className="inline">{label} </dt>
                <dd className="inline font-semibold uppercase">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {section && (
          <p className="mt-16 text-center text-[13.7px]">
            <a
              href={`/${section.slug}`}
              className="border-b border-white/40 pb-0.5 text-white transition-colors hover:border-white"
            >
              ← {section.label}
            </a>
          </p>
        )}
      </main>
    </Shell>
  );
}
