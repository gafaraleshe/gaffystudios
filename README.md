# Gaffy Studios 🎬

> The main business site for **Gaffy Studios Ltd** — the parent studio
> behind **SHOTBYGAFAR** (photography · videography · cinematography)
> and the **Gafar Aleshe** personal brand, plus tech products like
> InvoiceFlow and LinkVault.

Same index-card / graph-paper design language as
[gafaraleshe.com](https://www.gafaraleshe.com), on a black canvas.

## Pages

| Route          | Purpose                                                   |
| -------------- | --------------------------------------------------------- |
| `/`            | Selected work (films from `lib/work.ts`; stills until then) |
| `/commercial`, `/music-video`, `/narrative`, `/events` | Work by section |
| `/work/[slug]` | A film: YouTube embed + credits                           |
| `/stills`      | Photography sets, with a fullscreen viewer               |
| `/contact`     | Info / contact — founder, details, services, brands      |
| `/links`       | Every link                                                |
| `/faq`, `/terms` | Policies                                                |

Add a film by appending to `work` in `lib/work.ts` with its YouTube link.

## Tech Stack

| Layer      | Tool                    |
| ---------- | ----------------------- |
| Framework  | Next.js 16 (App Router) |
| Styling    | Tailwind CSS v4         |
| Animation  | Framer Motion           |
| Icons      | lucide-react + inline SVG |
| Deployment | Vercel                  |

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Editing content

- **Shop products** — edit the `products` array in `app/shop/page.tsx`
  and paste each product's checkout link into `checkoutUrl`.
- **Portfolio** — edit the `works` array in `app/portfolio/page.tsx`
  and point `videoUrl` at each project's video.
- **Links** — edit `socials` and `features` in `app/links/page.tsx`.

## Contact

- Email: contact@shotbygafar.com
- Instagram: [@gaffystudios](https://instagram.com/gaffystudios)
