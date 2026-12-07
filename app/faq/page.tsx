import type { Metadata } from "next";
import { SimplePage } from "@/components/SiteChrome";

export const metadata: Metadata = {
  title: "FAQ — Gaffy Studios",
  description:
    "Frequently asked questions about bookings, deposits, delivery, digital downloads, and policies at Gaffy Studios.",
};

const faqs = [
  {
    q: "How do I book a shoot?",
    a: "Email contact@shotbygafar.com or message us on WhatsApp (+44 788 265 5541) or Instagram (@gaffystudios) with your date, location, and what you have in mind. A non-refundable deposit secures your date; the remaining balance is due on or before the shoot date unless we agree otherwise in writing.",
  },
  {
    q: "What happens if I need to cancel or reschedule?",
    a: "With more than 48 hours' notice, your deposit is kept as credit toward a rescheduled date within 90 days. With less than 48 hours' notice, the deposit is forfeited. If we ever have to cancel due to circumstances beyond our control, we'll offer a reschedule or refund.",
  },
  {
    q: "How do I pay?",
    a: "All payments are processed securely through Stripe. We accept major credit and debit cards, Apple Pay, and Google Pay. Prices are in GBP — if you pay in another currency, your bank sets the exchange rate. We never store your card details.",
  },
  {
    q: "How long until I get my photos or video?",
    a: "Turnaround depends on the project and is confirmed when you book — highlight edits and portrait galleries are typically quicker, full wedding films and event edits take longer. We'll always give you a delivery date up front.",
  },
  {
    q: "Who owns the photos and videos?",
    a: "Gaffy Studios retains the intellectual property in all photography and video content. You receive a personal-use licence for your deliverables. We may feature work in our portfolio and on social media unless you ask us not to in writing before the session.",
  },
  {
    q: "How are digital products (wallpaper packs) delivered?",
    a: "Automatically — a download link is emailed within 24 hours of purchase (usually instantly). Links stay valid for 365 days from purchase.",
  },
  {
    q: "Can I get a refund on a digital download?",
    a: "All sales on digital products are final once download access is granted, and you waive any cooling-off period for digital content. Exceptions: duplicate charges and permanently broken download links — contact us within 7 days and we'll put it right.",
  },
  {
    q: "Do you travel for shoots?",
    a: "We're based in Portsmouth, UK and shoot across the UK. Travel outside the local area may carry a fee — tell us your location when you enquire and we'll include it in your quote.",
  },
  {
    q: "What's the difference between Gaffy Studios, SHOTBYGAFAR, and Gafar Aleshe?",
    a: "Gaffy Studios Ltd is the parent studio. SHOTBYGAFAR is our photography, videography, and cinematography brand. Gafar Aleshe is the founder's personal brand and software engineering portfolio. Tech products like InvoiceFlow and LinkVault are built under Gaffy Studios.",
  },
];

export default function FaqPage() {
  return (
    <SimplePage
      title="FAQ"
      intro="Bookings, payments and delivery. Anything else — contact@shotbygafar.com."
    >
      <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
        {faqs.map((f, i) => (
          <li key={f.q}>
            <details className="group py-4" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 [&::-webkit-details-marker]:hidden">
                <span className="font-mono text-[13px] font-semibold uppercase tracking-wide text-white">
                  {f.q}
                </span>
                <span className="font-mono text-[13px] text-white/50 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 font-mono text-[12px] leading-relaxed text-white/60">
                {f.a}
              </p>
            </details>
          </li>
        ))}
      </ul>
    </SimplePage>
  );
}
