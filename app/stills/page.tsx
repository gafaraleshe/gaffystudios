import type { Metadata } from "next";
import { SimplePage } from "@/components/SiteChrome";
import { StillsGrid } from "@/components/stills/StillsGrid";

export const metadata: Metadata = {
  title: "Stills — Gaffy Studios",
  description:
    "Concerts, events, birthdays, football, lifestyle, nightlife and brand photography by Gaffy Studios.",
};

export default function StillsPage() {
  return (
    <SimplePage
      title="Stills"
      intro="Photography from the studio. Tap a frame to flick through the set."
      wide
    >
      <div className="mt-12">
        <StillsGrid />
      </div>
    </SimplePage>
  );
}
