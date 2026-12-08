# Gowin Buildworks — Turnkey Home Construction in Bangalore

A modern, multi-page Next.js (App Router, TypeScript strict) website built for **Gowin Buildworks**, a turnkey residential and commercial construction company in Bangalore, India.

## Tech Stack

- **Framework**: Next.js (App Router) + TypeScript (strict)
- **Styling**: Tailwind CSS v4 with custom design tokens (`app/globals.css`)
- **Typography**: `Playfair Display` (display headings) & `Inter` (body/UI) via `next/font/google`
- **Animations**: Framer Motion with `prefers-reduced-motion` support
- **Forms & Validation**: React Hook Form + Zod + `/api/enquiry` Route Handler
- **SEO**: `generateMetadata`, canonical URLs, `app/sitemap.ts`, `app/robots.ts`, `app/opengraph-image.tsx`, and server-rendered JSON-LD (`Organization`, `GeneralContractor`, `BreadcrumbList`, `Service`, `FAQPage`, `Article`)

---

## Running Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env.example` to `.env.local` and fill in your values:
   ```bash
   cp .env.example .env.local
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Run type check, lint, and production build**:
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

## Editing Business Details & Content

### 1. Business Info, Contact Details & Stats
All central business details live in **`lib/site-config.ts`**:
- Phone number, WhatsApp number & pre-filled message, email, office address, Google Maps embed URL
- Social media links
- Hero video URL and poster fallback URL
- Company stats (currently marked as editable placeholders)
- Google Analytics ID & Search Console verification (via `.env.local`)

### 2. Services, Projects, Areas, Process & Blog
All content is stored in strongly typed files inside **`data/`** and statically generated with `generateStaticParams`:
- `data/services.ts` — 6 construction & contracting services
- `data/projects.ts` — Portfolio projects, specs, and image galleries
- `data/areas.ts` — 8 Bangalore locality guides
- `data/process.ts` — 6-stage turnkey construction workflow
- `data/blog.ts` — Blog articles
- `data/home.ts` — Homepage Why Choose Us, testimonials (placeholders), and FAQs

---

## Replacing the Hero Video

The hero background video currently uses a placeholder stock video URL in `lib/site-config.ts`. To use your own local video:

1. Place your compressed MP4 file at `public/videos/hero.mp4`.
2. In `lib/site-config.ts`, update `heroVideoUrl`:
   ```ts
   heroVideoUrl: "/videos/hero.mp4",
   ```
3. Optionally update `heroPosterUrl` with a local poster image in `public/images/`.

---

## Contact Form Email / CRM Integration

The contact form submits to `app/api/enquiry/route.ts`. Inside that file, uncomment either **Option A (Resend Email API)** or **Option B (Google Sheets / Webhook)** and set the corresponding keys in `.env.local`:
- `RESEND_API_KEY` and `ENQUIRY_TO_EMAIL`
- or `ENQUIRY_WEBHOOK_URL`

---

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com).
3. Add environment variables (`NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_GA_ID`, `NEXT_PUBLIC_GSC_VERIFICATION`, `RESEND_API_KEY`, etc.) in the Vercel dashboard.
4. Deploy. Vercel automatically builds and serves the Next.js App Router app with edge/static optimization.
