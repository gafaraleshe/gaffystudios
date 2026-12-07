import Link from "next/link";
import { Shell } from "@/components/SiteChrome";
import { ComingSoon, SectionTitle, WorkGrid } from "@/components/work/WorkGrid";
import { StillsGrid } from "@/components/stills/StillsGrid";
import { work } from "@/lib/work";

export default function Home() {
  const selected = work.filter(p => p.selected);
  const items = selected.length ? selected : work;

  return (
    <Shell>
      <main className="px-4 sm:px-[15px]">
        <SectionTitle>Selected work</SectionTitle>
        {items.length ? (
          <WorkGrid items={items} />
        ) : (
          <>
            <ComingSoon>Films coming soon. In the meantime, stills.</ComingSoon>
            <StillsGrid limit={4} />
            <p className="mt-12 text-center text-[13.7px]">
              <Link
                href="/stills"
                className="border-b border-white/40 pb-0.5 text-white transition-colors hover:border-white"
              >
                all stills
              </Link>
            </p>
          </>
        )}
      </main>
    </Shell>
  );
}
