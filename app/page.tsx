import { Row, Rows, SimplePage } from "@/components/SiteChrome";
import { work } from "@/lib/work";

export default function Home() {
  return (
    <SimplePage
      title="Gaffy Studios"
      intro="Film and photography studio, founded by Gafar Aleshe. Portsmouth, UK."
    >
      <Rows>
        {work.length ? (
          work.map(p => (
            <Row
              key={p.slug}
              label={p.title}
              detail={p.director ? `dir ${p.director}` : "Film"}
              href={`/work/${p.slug}`}
            />
          ))
        ) : (
          <Row
            label="Films"
            detail="First films on the way"
            aside={
              <span className="font-mono text-[11px] uppercase tracking-wide text-white/40">
                Coming soon
              </span>
            }
          />
        )}
        <Row
          label="Stills"
          detail="Concerts, events, football, lifestyle & brand"
          href="/stills"
        />
        <Row label="Contact" detail="Bookings and enquiries" href="/contact" />
      </Rows>
    </SimplePage>
  );
}
