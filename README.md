# Empowering Beauty Digital Concierge

iPad-first kiosk for **Empowering Beauty**, uniting **The MOD Medspa** and **The Style Lounge Salon** at 417 North Main Street, Austin, MN.

## Run locally

```bash
npm install
npm run dev
```

Production preview:

```bash
npm run build
npm run preview
```

GitHub Pages is published from `main` to `https://themodsls.github.io/mod-style-concierge/`. Asset URLs use `import.meta.env.BASE_URL` so images, logos, and fonts load under that subpath.

## What’s included

- Three-pillar homepage with December 2026 specials
- Find Your Perfect Service quiz and personalized results
- Dual-brand service directories and dedicated service detail pages
- Our Full Service Menu with both locations, category groupings, Phorest booking, and SVG QR codes
- Our Products page for professional-grade salon and medical-grade lines
- The Beauty Edit editorial magazine hub
- Before & After gallery with Skin and Hair tabs, treatment filters, and a lightbox
- Hairlosophy YOU Partline Toppers spotlight for The Style Lounge Salon
- Combined prize wheel with four Style Lounge perks and four MOD Medspa perks
- Inactivity reset for shared-kiosk use

Service menus live in `src/data/services.ts`. Beauty Edit stories live in `src/data/beautyEdit.ts`. Before & After photos live in `src/data/beforeAfter.ts` and `public/photos/ba-*.jpg`. Add a square JPEG and an entry there to include another Skin or Hair result. Hairlosophy YOU Partline Toppers copy lives in `src/data/partlineToppers.ts`.

## Staff QR codes and referral tracking

The hidden staff page is `/staff-qr.html`. It is not linked from client navigation. Paste the Google Apps Script Web App URL into `TRACKER_ENDPOINT_URL` in `src/lib/tracker-config.ts`, or save a test URL on the staff page. Referral visits use `?ref=<slug>` such as `?ref=frontdesk` or `?ref=brenda`.
