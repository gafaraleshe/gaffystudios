import type { Metadata } from "next";
import { Shell } from "@/components/SiteChrome";
import { EMAIL, INSTAGRAM_URL, YOUTUBE_URL } from "@/lib/work";

export const metadata: Metadata = {
  title: "info / contact — GAFFY STUDIOS",
  description:
    "Gaffy Studios Ltd, founded by Gafar Aleshe. Film and photography based in Portsmouth, UK.",
};

const brands = [
  {
    name: "SHOTBYGAFAR",
    detail: "photography · videography · cinematography",
    href: "https://shotbygafar.com",
  },
  {
    name: "Gafar Aleshe",
    detail: "personal brand · software engineer",
    href: "https://www.gafaraleshe.com",
  },
  {
    name: "Hermite Labs",
    detail: "software for editors and creative studios",
    href: "https://hermitelabs.com",
  },
];

const services = [
  "brand films & commercials",
  "music videos",
  "weddings & events",
  "photography",
];

function Block({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-8">
      {title && <p className="mb-2 font-bold uppercase">{title}</p>}
      {children}
    </div>
  );
}

export default function Contact() {
  return (
    <Shell>
      <main className="mx-auto max-w-md px-4 text-center text-[12px] leading-[1.7] text-white">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/gafar-profile.jpg"
          alt="Gafar Aleshe, founder of Gaffy Studios"
          className="mx-auto mt-6 aspect-square w-full max-w-[333px] object-cover grayscale md:mt-16"
        />

        <Block>
          <p className="uppercase">Gaffy Studios Ltd.</p>
          <p>Founded by Gafar Aleshe.</p>
          <p className="uppercase">Based in Portsmouth, UK.</p>
        </Block>

        <Block>
          <p>
            E :{" "}
            <a href={`mailto:${EMAIL}`} className="hover:opacity-60">
              {EMAIL}
            </a>
          </p>
          <p>
            M :{" "}
            <a
              href="https://wa.me/447882655541"
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-60"
            >
              +44 (0) 7882 655 541
            </a>
          </p>
          <p>
            IG :{" "}
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-60"
            >
              @gaffystudios
            </a>
          </p>
          <p>
            YT :{" "}
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:opacity-60"
            >
              @gafaraleshe
            </a>
          </p>
        </Block>

        <Block title="Services">
          {services.map(s => (
            <p key={s}>{s}</p>
          ))}
        </Block>

        <Block title="Under the studio">
          {brands.map(b => (
            <p key={b.name}>
              <a
                href={b.href}
                target="_blank"
                rel="noreferrer"
                className="font-semibold uppercase hover:opacity-60"
              >
                {b.name}
              </a>{" "}
              — {b.detail}
            </p>
          ))}
        </Block>

        <Block>
          <p>Booking now. Usually replies within a day.</p>
        </Block>
      </main>
    </Shell>
  );
}
