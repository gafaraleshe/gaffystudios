import type { Metadata } from "next";
import { Row, Rows, SimplePage } from "@/components/SiteChrome";
import { EMAIL, INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/work";

export const metadata: Metadata = {
  title: "Contact — Gaffy Studios",
  description:
    "Gaffy Studios Ltd, founded by Gafar Aleshe. Film and photography based in Portsmouth, UK.",
};

export default function Contact() {
  return (
    <SimplePage
      title="Contact"
      intro="Gaffy Studios Ltd — founded by Gafar Aleshe. Portsmouth, UK. Booking now; we usually reply within a day."
    >
      <Rows>
        <Row label="Email" detail={EMAIL} href={`mailto:${EMAIL}`} />
        <Row
          label="WhatsApp"
          detail="+44 7882 655541"
          href="https://wa.me/447882655541"
        />
        <Row label="Instagram" detail="@gaffystudios" href={INSTAGRAM_URL} />
        <Row label="YouTube" detail="@gafaraleshe" href={YOUTUBE_URL} />
        <Row
          label="Founder"
          detail="Gafar Aleshe — gafaraleshe.com"
          href="https://www.gafaraleshe.com"
        />
        <Row
          label="SHOTBYGAFAR"
          detail="Photography & video bookings — shotbygafar.com"
          href="https://shotbygafar.com"
        />
        <Row
          label="Hermite Labs"
          detail="Software for editors and creative studios"
          href="https://hermitelabs.com"
        />
      </Rows>
    </SimplePage>
  );
}
