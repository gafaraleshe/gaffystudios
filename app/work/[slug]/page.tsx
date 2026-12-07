import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Row, Rows, SimplePage } from "@/components/SiteChrome";
import { embedUrl, projectOf, work } from "@/lib/work";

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
  return { title: p ? `${p.title} — Gaffy Studios` : "Gaffy Studios" };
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
  const credits: [string, string][] = [
    ...(p.director ? [["director", p.director] as [string, string]] : []),
    ...(p.credits ?? []),
  ];

  return (
    <SimplePage title={p.title}>
      <div className="mt-8 aspect-video w-full bg-neutral-950">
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
      {credits.length > 0 && (
        <Rows>
          {credits.map(([label, value]) => (
            <Row key={label} label={label} detail={value} />
          ))}
        </Rows>
      )}
    </SimplePage>
  );
}
