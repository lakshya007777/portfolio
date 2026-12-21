# Lakshya Kumar Singh | Search and accessibility audit

**21 December 2026 UTC** · [Production domain](https://www.lakshyasingh.dev/) · [Release and discovery playbook](GEO_STRATEGY.md)

The updated build is local. No production deployment, DNS change, Search Console verification, sitemap submission or IndexNow notification was made. Search observations describe the existing live site. They cannot measure the impact of the new build.

## Profile link follow-up

The [GitHub profile](https://github.com/lakshya007777) and the owner-confirmed [Instagram profile](https://www.instagram.com/lakshya007777/) both publicly linked to lakshyasingh.dev during the follow-up. LinkedIn required sign-in on the return visit, so the new outbound website link there remains unconfirmed. The separate [portfolio repository](https://github.com/lakshya007777/portfolio) Website field still pointed to a Vercel subdomain. The live sitemap listed six pages and /about/ returned 404.

The build now links all three profiles on the homepage, About and Contact pages, in both Markdown files and in every Person graph. The shared username and the two AI projects help distinguish the author from namesakes. All 14 pages passed the updated link, Schema.org vocabulary and responsive checks. The new Instagram link brings the outgoing URL count to 22. The original measurements and search observations below predate this profile change.

## Technical findings

| Area | Before | Local release candidate |
| --- | --- | --- |
| Architecture | Vite, React, TypeScript, Tailwind, build-time React rendering and browser hydration. The homepage and five case studies already had readable HTML. | Same framework and homepage interactions. Fourteen HTML documents. The 13 secondary pages use a small theme script and no React client bundle. |
| Metadata | Six canonical URLs, title, description, author, Open Graph, X cards and a basic graph. Local education edits had already added keywords. The live site still used the earlier professional summary. | Fourteen unique titles and descriptions, self-canonicals, consistent image previews with dimensions, descriptive alternatives, language and icon metadata. |
| Discovery | Sitemap and short Markdown file existed. Full Markdown returned 404. Most profile topics were page fragments. | Generated sitemap and both Markdown documents. Footer and contextual links reach every page. A standalone technical article lives at /blog/. |
| URLs | The three noncanonical home variants redirected permanently. Both /index.html and /projects/fairness-audit/index.html also returned 200. | Explicit www, directory index and old photo redirects. Existing trailing slash convention retained. No catch-all rewrite. |
| Credibility | Unsupported numerical claims and a hackathon win. No résumé or standalone participation record. | Homepage counts derive from the project list. Public event evidence, a one-page PDF, contact and résumé pages. |
| Rendering and accessibility | Heavy animation dependency for the scroll indicator, fixed-size downloads, font shift, repeated case-study controls and two label mismatches. | CSS scroll animation with fallback, preserved section transitions, mobile menu, filters, theme, game and GitHub graph. Added skip links, descriptive controls, keyboard scrolling, dimensions, no-script navigation and responsive image variants. |
| Security | Permissive wildcard robots policy, no app-level security headers configured in the repository. npm reported 7 affected packages including Vite. | Training exclusions, constrained external requests, iframe sandbox, referrer and permissions policies, safer build variables and 0 known npm advisories on the final lockfile. |

### URLs and hosting

The original live site responded to HTTP www with 308 to HTTPS www. HTTP apex took two permanent hops through HTTPS apex to www. HTTPS apex returned 308 directly to www. A missing trailing slash on Fairness Audit redirected with 308. Its canonical URL returned 200. A deliberately unknown path returned 404. Live robots.txt, sitemap.xml and llms.txt returned 200. The missing full text file has been generated locally.

The new [configuration](vercel.json) relies on [Vercel’s HTTP upgrade](https://vercel.com/docs/redirects), adds host-specific fallback and index aliases, sets a canonical Link header for the PDF and caches fingerprinted assets. Local tests with @vercel/routing-utils 6.6.5 checked 41 permanent redirects across the 14 page paths, confirmed no canonical path redirected and checked the security-header match. The tests covered 14 apex URLs, 14 index aliases and 13 slashless URLs. The old PNG address redirects to the correctly labeled JPEG. Post-release HTTP behavior still needs confirmation.

### Identity and evidence

- The owner supplied the hometown, current year, course and campus location. Home and school are represented separately. No employment, graduation date or award was inferred.
- [GitHub](https://github.com/lakshya007777) displays the full name. The five repositories are public under that handle. Repository creation dates came from GitHub. Development details were checked in [Deadline Guardian AI](https://github.com/lakshya007777/Deadline-guardian/blob/main/index.html), [Fairness Audit](https://github.com/lakshya007777/FairnessAudit/blob/main/backend/app/api/routes.py), [Bumble bEEs](https://github.com/lakshya007777/Bumble-bees-game/blob/main/script.js), [Weather Stopwatch](https://github.com/lakshya007777/StopWatch/blob/main/script.js) and the [landing page study](https://github.com/lakshya007777/Netflix-Clone). The two priority studies explain data flow, risks and possible improvements. No benchmarks or collaborator names were added without evidence.
- [LinkedIn](https://www.linkedin.com/in/lakshya-singh-3509a4381) returned 999 to the automated client. A normal signed-out browser showed Lakshya Singh, Kolkata, Techno Main – Salt Lake and a TechSprint participation certificate listed for January 2026. His [public post](https://www.linkedin.com/posts/lakshya-singh-3509a4381_hackathon-ai-codingninjas-activity-7490999915301580800-CUFv) reports participation in Build with AI Solution Challenge 2026 and Vibe2Ship. The [backend entry point](https://github.com/lakshya007777/FairnessAudit/blob/main/backend/main.py) connects Fairness Audit to the challenge. This is profile and source evidence, without independent organizer verification.
- **Owner review**. Supply issuer or organizer evidence before restoring a win, 25+ hackathons, 30+ completed projects or 3+ years of experience. Review the generated résumé and the stopwatch article before publication. No public email, verified extra profiles, additional project collaborators, certificate file or hosting credentials were provided. LinkedIn is the contact route. Three demos were checked. No unverified demo was added.
- **Separate project risk**. The Deadline Guardian prototype handles an optional AI key in browser storage. Its case study cautions against entering secrets or private data. The external project was not modified.

### Structured data and quality checks

`npm run build` passed TypeScript, both Vite builds, generation and `npm run check:seo`. Fourteen pages passed HTML parsing, one main heading, readable initial HTML, internal and fragment links, canonical uniqueness, social images, metadata, robots access, sitemap membership and JSON-LD checks. All 25 referenced local assets tested by the check existed. Every page is reachable from home. All 21 outbound anchors were checked by HTTP. Twenty returned 200, including all three demos. LinkedIn required the browser check above. The embedded game and contribution endpoint also returned 200.

Each graph includes the same Person identified by `https://www.lakshyasingh.dev/#person` and a WebSite. The profile and About page identify the person as their main entity. Case studies link Articles to SoftwareSourceCode and applicable SoftwareApplication nodes. The technical post uses BlogPosting. The résumé is a CreativeWork. Non-home pages include visible breadcrumbs and BreadcrumbList. Dates describe writing, editing or repository creation. First publication dates await release.

The graph checks verified identifiers, references, author and page connections, primary types, breadcrumbs and required project fields. The additional vocabulary run checked 14 graphs against 3,256 entries from the [official Schema.org JSON-LD vocabulary](https://schema.org/version/latest/schemaorg-current-https.jsonld), including inherited property domains and object ranges. Zero failures. The local checker does not certify every literal constraint, Google rich-result eligibility or actual indexing. Google’s hosted tools have not been run on this unreleased build. No fictitious ratings or prices were supplied.

To reproduce the optional vocabulary check, save the linked JSON-LD file locally and pass its path to the command below. The default build stays offline after dependency installation.

```sh
npm run build
npm run check:seo -- /path/to/schemaorg-current-https.jsonld
npm run check:live -- --external
npm run indexnow -- /about/ /projects/fairness-audit/
```

Google and Bing public verification values and the IndexNow key are optional. Valid and invalid sample settings were tested in memory. IndexNow was exercised in dry-run mode, including a deleted-path example. No public request was sent. The build excludes hidden public files. Pattern checks found no obvious private keys or common credentials in the reviewed source or output. This was a static review and dependency audit, without penetration testing or access to provider secrets.

## Mobile performance and interaction tests

[Measured Lighthouse values](audit/lighthouse-summary.json) from Lighthouse 13.9.1, Chrome 159, local production preview on Windows, simulated mobile throttling with 4× CPU slowdown. The baseline was the working tree with the earlier student profile edits. The table compares one baseline run with the completed build. Values vary between runs.

| Measurement | Homepage before | Homepage after | Fairness Audit after |
| --- | ---: | ---: | ---: |
| Performance | 80 | 100 | 100 |
| Accessibility | 100 | 100 | 100 |
| Best practices | 100 | 100 | 100 |
| SEO | 100 | 100 | 100 |
| First contentful paint | 0.76 s | 0.99 s | 0.97 s |
| Largest contentful paint | 3.09 s | 1.67 s | 1.10 s |
| Cumulative layout shift | 0.068 | 0 | 0 |
| Total blocking time | 486 ms | 11 ms | 0 ms |
| Transfer recorded | 666 KiB | 473 KiB | 52 KiB |

The home JavaScript bundle dropped from 364,933 to 236,765 bytes, or 116,824 to 74,989 bytes gzip. The smaller portrait is 38,482 bytes, down from 147,160 bytes for the original. The new build preloads one Latin font, defers GitHub requests until near the activity section and reserves image dimensions. First paint was slightly later. Lighthouse still flagged image sizing, unused JavaScript and render-blocking resources. The local results do not measure the public CDN or real-user Core Web Vitals.

Headless Chrome tests applied the configured security headers and checked all 14 pages at widths of 320, 390, 768, 1024 and 1440 CSS pixels. No document-width overflow or client errors were observed. All pages exposed readable content with JavaScript disabled. A missing preview URL returned 404. Tests exercised menu open, Escape and section navigation, AI and All filters, details, the game iframe, theme persistence, reduced motion and GitHub activity. The calendar rendered 359 cells in the sample. Local Event Timing samples during scripted interactions were 24–56 ms. **Field INP remains unknown.** No production CrUX, Search Console or real-user telemetry was available. The PDF was rendered and visually checked as one A4 page.

## Crawler and discovery baseline

Requests to the existing homepage using Googlebot, bingbot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, Claude-SearchBot, Claude-User and DuckDuckBot strings all returned 200 with rendered content. This checks those headers from one network. Actual provider IP behavior, bot management, CAPTCHA rules, rate limits and firewall settings were not independently accessible. [Brave](https://search.brave.com/help/brave-search-crawler) follows Googlebot access.

Locally, the robots parser confirmed that each of these agents plus a generic search bot can retrieve pages, discovery files and referenced assets. GPTBot, ClaudeBot, Google-Extended, Applebot-Extended and CCBot are disallowed. [Google-Extended](https://developers.google.com/crawling/docs/google-extended) affects training and some grounding outside Google Search. The owner can review that combined trade-off separately. Search access remains open. A public wildcard cannot enforce the behavior of every future or noncompliant crawler.

### Signed-out browser test

On 21 December 2026 UTC the same English query, **Find Lakshya Kumar Singh’s developer portfolio**, was used across public services from India. “No” means the intended link or named work was absent from the observed answer or visible result set. No claim is made about an entire search index.

| Surface | Correct identity | Domain cited | Facts and confusion | Important projects |
| --- | --- | --- | --- | --- |
| [Google Search](https://www.google.com/search?q=Find+Lakshya+Kumar+Singh%E2%80%99s+developer+portfolio.) | Unconfirmed | No | Other portfolios and namesakes appeared | None observed |
| Google AI Overview | No | No | Selected a different developer at lakshya.online | None observed |
| [Bing](https://www.bing.com/search?q=Find+Lakshya+Kumar+Singh%E2%80%99s+developer+portfolio.) | Unconfirmed | No | Different accounts and portfolios | None observed |
| [Brave](https://search.brave.com/search?q=Find+Lakshya+Kumar+Singh%E2%80%99s+developer+portfolio.) | Unconfirmed | No | Other development portfolios | None observed |
| [DuckDuckGo](https://duckduckgo.com/?q=Find+Lakshya+Kumar+Singh%E2%80%99s+developer+portfolio.) | Unconfirmed | No | Several similar names and other handles | None observed |
| ChatGPT with web citations | No | No | Chose another portfolio on Vercel | None observed |
| Gemini | Partial | Yes | Listed the right developer alongside distinct namesakes. Matched UI, React, games and fairness tooling. | Deadline Guardian AI, Fairness Audit, Bumble bEEs, Weather Stopwatch |
| Perplexity | No | No | Returned two different portfolios | None observed |
| Claude and Copilot | Untested | Unknown | Sign-in required | Unknown |
| Grok | Unscored | Unknown | Asked for signup after the prompt | Unknown |

A separate general web search ran all eight [test questions](GEO_STRATEGY.md). No official domain or matching GitHub handle appeared in the sampled results. Queries 1–4 and 6–7 surfaced namesakes or unrelated profiles. Query 5 surfaced generic domain ownership resources. Query 8 returned other fairness tools with no confirmed author match. One direct web fetch tool could not retrieve the domain, although direct HTTP and Gemini could. Record these differences rather than inferring global crawler blocking. Search after deployment remains untested.

## Release checklist and changed files

The local branch tracks the existing GitHub portfolio. No deployment command, linked Vercel project directory or release workflow was present in the repository. Use the approved project connection when releasing. Next steps are owner review, deployment, `npm run check:live`, webmaster verification, sitemap submission and scheduled manual comparison using [GEO_STRATEGY.md](GEO_STRATEGY.md).

| Area | Files |
| --- | --- |
| Project settings | `.gitignore`, `.env.example`, `index.html`, `package.json`, `package-lock.json`, `vite.config.ts`, `vercel.json` |
| Public files | `public/robots.txt`, `public/theme.js`, `public/about-photo.png` renamed to `public/about-photo.jpg` |
| Build, checks and notifications | `scripts/generate-pages.mjs`, `scripts/config.mjs`, `scripts/resume.mjs`, `scripts/check-seo.mjs`, `scripts/structured-data.mjs`, `scripts/check-live.mjs`, `scripts/indexnow.mjs` |
| Rendering and content | `src/App.tsx`, `src/main.tsx`, `src/ProjectPage.tsx`, `src/prerender.tsx`, `src/index.css`, `src/data/site.ts`, `src/data/pages.ts` |
| Components under `src/components/` | `hero/HeroIntro.tsx`, `hero/HeroPortrait.tsx`, `layout/Footer.tsx`, `layout/Header.tsx`, `sections/About.tsx`, `sections/Achievements.tsx`, `sections/Contact.tsx`, `sections/GitHubContributions.tsx`, `sections/Works.tsx`, `ui/ThemeToggle.tsx` |
| Documentation and results | `README.md`, `SEO_AUDIT.md`, `GEO_STRATEGY.md`, `audit/lighthouse-summary.json` |

Generated HTML, Markdown, XML, optimized images and the résumé live under `dist/`. This directory is recreated on each build.
