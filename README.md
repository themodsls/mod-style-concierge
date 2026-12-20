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

## What’s included

- Three-pillar homepage with December 2026 specials
- Glow Finder Quiz and personalized results
- Dual-brand service directories and dedicated service detail pages
- Build Your Beauty Day planner with Phorest booking and SVG QR codes
- The Beauty Edit editorial magazine hub
- Transformation Gallery with combined MOD results and Style Lounge before/after sliders
- Sister-brand spin wheel with the eight approved perks
- Inactivity reset for shared-kiosk use

Service menus live in `src/data/services.ts`. Beauty Edit stories live in `src/data/beautyEdit.ts`. Transformation photos and copy live in `src/data/transformations.ts` so future before-and-afters can be added without changing UI code.
