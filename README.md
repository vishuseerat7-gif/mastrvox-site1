# MASTRVOX website (React + Vite)

56 real pages, each with its own URL (hash routes, so it works on any static host):
Home, About, Services (+9), Industries (+24), Case studies (+6), Insights (+3), Careers, Contact, Sitemap, 4 legal pages, 404.

## Run
    npm install
    npm run dev        # development
    npm run build      # production build into dist/ (upload dist/ anywhere)
    npm run preview

## Where things are
- src/pages/Pages.jsx      all inner pages
- src/pages/Home.jsx       home (animated hero + reels, uses src/homeBody.html and src/homeScripts.js)
- src/components/Layout.jsx header + footer
- src/baseData.json        services, blog posts, roles
- src/industryData.js      industries and case studies
- src/styles.css           all styling
- public/assets/           logo layers (head, body, feathers, wordmark) as real image files

Stats, case-study numbers, blog posts, roles, contact details and legal text are samples. Replace them.

## Adding your own photos and videos
Every image/video slot is already wired. Drop a file in `public/media/` with the slot name and it replaces the illustration automatically, no code change:
- `service-seo.jpg` / `service-seo.mp4` (hero of the SEO page), `seo-1.jpg` ... `seo-4.jpg` (the four blocks), `seo-showreel.mp4` (process video)
- `industry-healthcare.jpg` (tiles and hero), `case-streetwear-drop.jpg` / `.mp4`, `blog-ai-search.jpg`
- `about-hero.jpg`, `about-1..3.jpg`, `story-1..4.jpg`, `culture-1..3.jpg`
Pattern: `<name>.jpg` for images, `<name>.mp4` for muted looping video. Missing files just show the built-in artwork (the browser console shows harmless 404s for them).
