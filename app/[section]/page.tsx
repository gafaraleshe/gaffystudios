import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/SiteChrome";
import { ComingSoon, SectionTitle, WorkGrid } from "@/components/work/WorkGrid";
import { sectionOf, sections, workIn } from "@/lib/work";

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.map(s => ({ section: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}): Promise<Metadata> {
  const { section } = await params;
  const s = sectionOf(section);
  return { title: s ? `${s.label} — GAFFY STUDIOS` : "GAFFY STUDIOS" };
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const s = sectionOf(section);
  if (!s) notFound();
  const items = workIn(s.slug);

  return (
    <Shell>
      <main className="px-4 sm:px-[15px]">
        <SectionTitle>{s.label}</SectionTitle>
        {items.length ? (
          <WorkGrid items={items} />
        ) : (
          <ComingSoon>New work coming soon.</ComingSoon>
        )}
      </main>
    </Shell>
  );
}
