# DBeats Dance Studio · demo website

One-page demo for DBeats Dance Studio (Gottigere, Bengaluru), built from `../DBeats-website-build-brief.pdf` plus the studio's Instagram (@dbeats_dance_studios). React + TypeScript + Vite + Tailwind v4, `motion` for the progress bar and hero parallax. No backend: the trial form opens WhatsApp with a prefilled message.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static output in dist/
npm run images   # images-src/*.jpg → public/images/dbeats/*.webp
```

## Content
Everything is in `src/data.ts`. Text in `[square brackets]` renders as a dashed red tag: it is a placeholder for Asif to confirm. Never replace one with a guess.

Added from Instagram beyond the brief: the exact Google Maps pin from their bio, the Little Legends Dance Championship (Nov 28, 2026, judged by Shekhar Master), the Journey for Nationals (Bengaluru → Hyderabad), and 12 grid photos/reels.

## Deploy
Demo: Vercel (`vercel.json` included). Paid live site: Netlify or Cloudflare Pages.

## Before going live (with Asif's approval)
- Fill or remove every `[placeholder]`: class days, age groups, styles, PIN code, WhatsApp number, finalists' show, championship names, founder bio and photo, trial fee.
- Replace the Instagram-sized photos (≤640 px) with Asif's originals and his logo file; get his OK for photos showing children.
- Remove `<meta name="robots" content="noindex, nofollow">` from `index.html` and allow indexing in `public/robots.txt`.
- Remove the "Demo preview prepared by Bipin" line if Asif prefers.
