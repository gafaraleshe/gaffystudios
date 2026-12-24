import type { Metadata } from "next";
import { Row, Rows, SimplePage } from "@/components/SiteChrome";
import { ContactForm } from "./ContactForm";
import { EMAIL, INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/work";

export const metadata: Metadata = {
  title: "Contact — Gaffy Studios",
  description:
    "Gaffy Studios Ltd, founded by Gafar Aleshe. Film and photography across the UK.",
};

export default function Contact() {
  return (
    <SimplePage
      title="Contact"
      intro="Booking now, across the UK. We usually reply within a day."
    >
      <ContactForm />
      <Rows>
        <Row label="Email" detail={EMAIL} href={`mailto:${EMAIL}`} />
        <Row label="Instagram" detail="@gaffystudios" href={INSTAGRAM_URL} />
        <Row label="YouTube" detail="@gafaraleshe" href={YOUTUBE_URL} />
        <Row
          label="Founder"
          detail="Gafar Aleshe, gafaraleshe.com"
          href="https://www.gafaraleshe.com"
        />
        <Row
          label="SHOTBYGAFAR"
          detail="Photography & video bookings, shotbygafar.com"
          href="https://shotbygafar.com"
        />
        <Row
          label="Hermite Labs"
          detail="Software for editors and creative studios"
          href="https://www.hermitelabs.com"
        />
      </Rows>
    </SimplePage>
  );
}
