# Sukhmani Construction Bhopal — website

Live at **https://www.sukhmaniconstruction.com** — Next.js 16 (React) lead-generation website. Navy & white, mobile-first, English + Hindi (`/hi`).
Visitors book a free consultation with only **name + mobile number** — no OTP, no login.
Every booking lands in the owner's admin panel at **/admin**.

## Pages
| URL | What |
| --- | --- |
| `/`, `/hi` | Home: booking form, why us, designs, price, cost calculator, 14 stages, FAQ, contact |
| `/designs`, `/hi/designs` | 8 Canva-made 3D elevation ideas + sample 2D plans, each with "get price" |
| `/cost-calculator`, `/hi/cost-calculator` | Calculator + cost table by plot size |
| `/privacy`, `/hi/privacy` | Privacy policy |
| `/admin` | Owner dashboard (password) — leads, site visits, visitor sources incl. ChatGPT/AI |

## Go live on Vercel (one time)
1. **Database** — Vercel → this project → *Storage* → *Create / Connect* → **Neon Postgres** (free). Pick a Mumbai or Singapore region. This sets `DATABASE_URL` automatically. Tables are created on the first lead.
2. **Environment variables** — Vercel → *Settings* → *Environment Variables* (see `.env.example`):
   - `ADMIN_PASSWORD` (required) — long password only the owner knows
   - `ADMIN_SECRET` (required) — any long random text
   - `NEXT_PUBLIC_GA_ID` — Google Analytics 4 id `G-…`
   - `NEXT_PUBLIC_CLARITY_ID` — Microsoft Clarity project id (heatmaps + recordings)
   - `NEXT_PUBLIC_GSC_VERIFICATION` / `NEXT_PUBLIC_BING_VERIFICATION` — Search Console / Bing verification codes
   - optional alerts: `RESEND_API_KEY` + `LEAD_NOTIFY_EMAIL` (email per lead), WhatsApp Cloud API vars
3. **Analytics** — Vercel → *Analytics* → Enable (and *Speed Insights*).
4. Redeploy. Open `/admin`, log in, book a test visit from your phone, and check it appears.
5. **Search** — add the site in Google Search Console + Bing Webmaster Tools and submit `/sitemap.xml`.
6. **Google Business Profile** — set the website link to
   `https://<your-domain>/?utm_source=gbp&utm_medium=organic` so those visitors show as "Google Business Profile" in the admin panel.

## Where visitors come from (admin panel)
The site records one visit per browser session with its source: Google Search, Google Maps / Business Profile,
**ChatGPT, Perplexity, Gemini, Copilot, Claude** (AI assistants), Facebook/Instagram/YouTube, WhatsApp, or Direct.
Every lead also stores its source, landing page, device and language. Call and WhatsApp button taps are counted too.

## SEO / GEO / AEO already in place
Static pages, `sitemap.xml` with en/hi alternates, `robots.txt` (search + AI crawlers allowed, admin blocked),
`/llms.txt` summary for AI assistants, JSON-LD (GeneralContractor, FAQPage, Breadcrumb, ItemList),
canonical + hreflang, Open Graph image for WhatsApp shares, direct-answer FAQ in both languages.

## Local development
```bash
npm install
cp .env.example .env.local   # set ADMIN_PASSWORD + ADMIN_SECRET
npm run dev                  # http://localhost:3000 — leads are saved to .data/db.json without a database
```

## Editing content
- Text (English + Hindi): `src/content/dict.ts`, FAQ: `src/content/faqs.ts`, 14 stages: `src/content/stages.ts`
- Designs: `src/content/designs.ts` + images in `public/designs/`
- Phone, address, rate: `src/lib/site.ts`
