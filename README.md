# Gaffy Studios 🎬

> The main business site for **Gaffy Studios Ltd** — the parent studio
> behind **SHOTBYGAFAR** (photography · videography · cinematography)
> the **Gafar Aleshe** personal brand, and the **Hermite Labs** software
> (HermiteCut and HermiteFlow).

Same index-card / graph-paper design language as
[gafaraleshe.com](https://www.gafaraleshe.com), on a black canvas.

## Pages

Same plain look as gafaraleshe.com: the GS monogram, a display title, and
mono rows.

| Route          | Purpose                                     |
| -------------- | ------------------------------------------- |
| `/`            | Films, stills, contact and software         |
| `/work/[slug]` | A film: YouTube embed + credits             |
| `/stills`      | Photography sets, with a fullscreen viewer  |
| `/contact`     | Contact form, email, socials, brands        |
| `/links`       | Every link                                  |
| `/faq`, `/terms` | Policies                                  |

Add a film by appending to `work` in `lib/work.ts` with its YouTube link.

## Tech Stack

| Layer      | Tool                    |
| ---------- | ----------------------- |
| Framework  | Next.js 16 (App Router) |
| Styling    | Tailwind CSS v4         |
| Icons      | lucide-react + inline SVG |
| Deployment | Vercel                  |

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Editing content

- **Films**: append to `work` in `lib/work.ts`.
- **Software and prices**: `lib/software.ts`.
- **Links**: edit `socials` and `features` in `app/links/page.tsx`.

## Contact form

The form posts to HermiteFlow (`https://flow.hermitelabs.com/api/contact`),
which emails it to the studio. Set `NEXT_PUBLIC_CONTACT_API` to test against
another server.

## Contact

- Email: contact@shotbygafar.com
- Instagram: [@gaffystudios](https://instagram.com/gaffystudios)
