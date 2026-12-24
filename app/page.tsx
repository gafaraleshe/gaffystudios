import { Row, Rows, SimplePage } from "@/components/SiteChrome";
import { software } from "@/lib/software";
import { work } from "@/lib/work";

export default function Home() {
  return (
    <SimplePage
      title="Gaffy Studios"
      intro="Film, photography and software, founded by Gafar Aleshe. UK."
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
      <h2 className="mt-14 font-display text-2xl font-extrabold uppercase tracking-tight text-white">
        Software
      </h2>
      <Rows>
        {software.map(s => (
          <Row
            key={s.label}
            label={s.label}
            detail={s.detail}
            href={s.href}
            aside={
              s.price && (
                <span className="shrink-0 font-mono text-[12px] text-white/80">
                  {s.price}
                </span>
              )
            }
          />
        ))}
      </Rows>
    </SimplePage>
  );
}
