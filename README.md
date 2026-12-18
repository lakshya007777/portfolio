# Lakshya Portfolio

Single-page portfolio built with Vite, React, TypeScript, and Tailwind CSS — inspired by a modern designer/developer hero layout.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Customize content

Edit [`src/data/site.ts`](src/data/site.ts) for contact links, projects, skills and milestones. Set `email` and `resumeUrl` to show the optional email and résumé links. For a downloadable PDF, add it to `public` and use a path such as `/resume.pdf`. Edit the intro and biography in `src/components/hero/HeroIntro.tsx` and `src/components/sections/About.tsx`.

## Hero portrait

The hero uses `public/portrait.webp` and the About section uses `public/about-photo.png`. The source images for the optimized WebP files are kept in `assets/originals`.

For the hero, use a transparent portrait around 1000 × 1420 pixels.

## Search and sharing

`npm run build` renders the homepage and each `/projects/<slug>/` page into HTML. It also generates `dist/sitemap.xml` and `dist/llms.txt` from the same project data. Use `npm run preview` to inspect production HTML and metadata. Keep published project slugs stable.

The canonical domain is set in `src/data/site.ts`. If it changes, update the sitemap address in `public/robots.txt` too. Keep the trailing slash setting in `vercel.json` consistent with the generated URLs.

## Deploy

Static output is in `dist/` after `npm run build`. Deploy to Vercel, Netlify, or GitHub Pages.
