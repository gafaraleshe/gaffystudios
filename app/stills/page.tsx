import type { Metadata } from "next";
import { Shell } from "@/components/SiteChrome";
import { SectionTitle } from "@/components/work/WorkGrid";
import { StillsGrid } from "@/components/stills/StillsGrid";

export const metadata: Metadata = {
  title: "stills — GAFFY STUDIOS",
  description:
    "Concerts, events, birthdays, football, lifestyle, nightlife and brand photography by Gaffy Studios.",
};

export default function StillsPage() {
  return (
    <Shell>
      <main className="px-4 sm:px-[15px]">
        <SectionTitle>Stills</SectionTitle>
        <StillsGrid />
      </main>
    </Shell>
  );
}
