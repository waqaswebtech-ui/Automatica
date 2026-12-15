# Automatica website

Marketing website for **Automatica**, Johar Town, Lahore: automatic doors, roller shutters,
automatic barriers & parking systems, and security & industrial doors.

Built with Next.js 16 (App Router), TypeScript, Tailwind CSS v4, Motion (Framer Motion) and Lucide icons.
Every page is statically generated, so the site is fast and cheap to host.

## Run locally

Requires Node.js 20.9 or newer.

```bash
npm install
npm run dev          # http://localhost:3000
```

## Build for production

```bash
npm run build
npm start            # serves the production build on http://localhost:3000
npm run lint         # optional code check
```

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, choose **Add New → Project**, import the repository. The framework is detected automatically; no build settings need changing.
3. Under **Settings → Environment Variables**, add `NEXT_PUBLIC_SITE_URL` with your final domain (e.g. `https://www.example.com`).
4. Deploy. Then add your domain under **Settings → Domains** and redeploy once so canonical URLs and the sitemap use it.
5. Submit `https://your-domain/sitemap.xml` in Google Search Console.

## Environment variables

See `.env.example`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Live domain for canonical URLs, sitemap, Open Graph and structured data. |
| `CONTACT_WEBHOOK_URL` | Optional | JSON endpoint that receives contact-form submissions. |
| `NEXT_PUBLIC_CONTACT_FORM_ENABLED` | Optional | Set to `true` to post the form to `/api/contact` instead of opening WhatsApp. |

### Contact form

By default the form validates the inputs, then opens WhatsApp with every detail pre-filled for
`+92 305 4068007`. No server setup is needed.

For email or spreadsheet delivery as well, create a webhook (Formspree, Make, Zapier or a Google Apps
Script web app that accepts a JSON POST), set `CONTACT_WEBHOOK_URL` to it and set
`NEXT_PUBLIC_CONTACT_FORM_ENABLED=true`. The route `app/api/contact/route.ts` validates and forwards
`{ name, phone, email, category, message, source, submittedAt }`. If delivery fails, the visitor is
offered WhatsApp instead.

## Project structure

```
app/
  page.tsx                         Homepage (hero video + 9 sections)
  about/ contact/ projects/        About, Contact, Gallery
  privacy-policy/ terms/           Legal pages
  products/page.tsx                All products overview
  products/[category]/page.tsx     4 category pages
  products/[category]/[product]/   25 product detail pages
  api/contact/route.ts             Optional server-side form delivery
  sitemap.ts robots.ts manifest.ts SEO files
  icon.png apple-icon.png opengraph-image.jpg
components/
  navigation/   Header (sticky, mega-menu), MobileMenu (accordion)
  hero/         HeroVideo (orientation-matched video, one-line heading, two buttons)
  sections/     Homepage and shared sections (CTA, contact, gallery, industries…)
  products/     CategoryCard, ProductCard
  forms/        ContactForm (validation + WhatsApp / webhook submission)
  layout/       Footer, FloatingContact (WhatsApp + call)
  ui/           Buttons, Logo, Reveal animations, Breadcrumbs, JSON-LD, PageHero
data/
  categories.ts  The 4 categories: names, SEO copy, applications, benefits
  products.ts    All 25 products: names, images, descriptions, applications
  content.ts     Navigation, "Why choose", industries
  gallery.ts     Gallery items (built from product photos)
lib/site.ts      Business details, WhatsApp link helpers, site URL
public/
  images/products/       25 portrait product photographs, original full resolution
  images/products-wide/  25 landscape photos (first photo set) used for wide banners and social previews
  images/brand/      Logo (white + navy versions, original JPG)
  videos/            Hero videos: landscape (desktop/laptop) and portrait (phones/portrait tablets), first-frame posters, audio removed
```

## Adding or editing products

All product content lives in `data/products.ts` and `data/categories.ts`. Navigation, the mega-menu,
footer, category pages, product pages, sitemap and structured data all read from these files.

To add a product: put a 1600×900 JPG in `public/images/products/`, then add an entry to `products`
with its `category`, `slug`, `name`, `image` and text. Its page, menu link and sitemap entry are created
automatically on the next build. Set `featured: true` to show it on the homepage.

## Performance and accessibility notes

- Hero videos load only on the client; the poster image is the first paint. Only the active and next clip are fetched.
  Mobile gets 480p versions. Video is skipped for reduced-motion and data-saver users.
- Images are served through `next/image` (AVIF/WebP, responsive sizes, lazy loaded).
- Fonts (Nunito Sans for headings, navigation and text; Lato 900 for the hero heading) are self-hosted by `next/font`.
- All animations respect `prefers-reduced-motion`. Menus, lightbox and forms are keyboard accessible.
