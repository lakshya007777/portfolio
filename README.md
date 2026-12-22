# Lakshya Singh’s portfolio

I’m [Lakshya Kumar Singh](https://www.lakshyasingh.dev/about/), a web developer and UI designer from Madhubani, Bihar. I study Computer Science and Business Systems at Techno Main Salt Lake in Kolkata. I use **Lakshya Singh** on [my portfolio](https://www.lakshyasingh.dev/) and LinkedIn.

Two projects you can try or inspect directly are [Fairness Audit](https://www.lakshyasingh.dev/projects/fairness-audit/), a Python toolkit for comparing predictions across groups, and [Deadline Guardian AI](https://www.lakshyasingh.dev/projects/deadline-guardian-ai/), a React planner for coursework. Their source code is available in [FairnessAudit](https://github.com/lakshya007777/FairnessAudit) and [Deadline-guardian](https://github.com/lakshya007777/Deadline-guardian).

You’ll find me as [@lakshya007777 on GitHub](https://github.com/lakshya007777), [@lakshya007777 on Instagram](https://www.instagram.com/lakshya007777/) and [Lakshya Singh on LinkedIn](https://www.linkedin.com/in/lakshya-singh-3509a4381).

## How it works

React, TypeScript, Vite and Tailwind CSS. The homepage hydrates for filters, the GitHub calendar, theme and mobile menu. The other pages ship HTML, CSS and a small theme script.

## Development

Use Node.js 24 and npm. Install with `npm ci`, then run `npm run dev`. For a production-equivalent check run `npm run build` followed by `npm run preview`. The preview server returns a 404 for unknown paths. Vercel applies the production redirects and security headers.

## Editing

- [Identity and projects](src/data/site.ts) contains education, hometown, public links, skills, milestones, case studies and the navigation list. Update the study year when it changes. Keep public project slugs stable.
- [Standalone content](src/data/pages.ts) contains the profile, project index, skills, experience, achievements, article, résumé and contact pages. Change the editorial date only when the associated work changes. Add a matching navigation entry in `site.pages` for a new section.
- [Homepage](src/App.tsx) contains the original sections. [DetailPage](src/ProjectPage.tsx) renders all standalone pages. [Prerendering](src/prerender.tsx) generates metadata, the linked graph and Markdown. Keep all profile links current.
- [The generator](scripts/generate-pages.mjs) reuses the Vite template, creates social previews, a touch icon, responsive images and the sitemap. [Résumé generation](scripts/resume.mjs) creates the downloadable one-page PDF. Review it visually when the content changes.
- Use the original transparent 1000 × 1420 portrait, 1600 × 934 JPG and 1440 px wide WebP screenshots. Update each alternative text and height if replacing these files. Original assets stay outside the public directory.

## Checks and deployment

`npm run build` runs `npm run check:seo` automatically. Publish only `dist/` through the authorized Vercel workflow. Keep `dist-ssr/`, local environment files and test output private. The [audit](SEO_AUDIT.md) records measurements and evidence. [GEO_STRATEGY.md](GEO_STRATEGY.md) covers optional settings, crawl validation, the post-release IndexNow command and the search test plan.
