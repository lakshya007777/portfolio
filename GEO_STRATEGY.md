# Search and digital identity playbook

**Primary URL** [www.lakshyasingh.dev](https://www.lakshyasingh.dev/) · **Entity** `https://www.lakshyasingh.dev/#person`

Lakshya Singh is the name on the homepage and [LinkedIn profile](https://www.linkedin.com/in/lakshya-singh-3509a4381). Lakshya Kumar Singh is his full name on the résumé and project bylines. Both refer to one developer from Madhubani, Bihar, studying Computer Science and Business Systems at Techno Main Salt Lake in Kolkata. Check the domain, projects and @lakshya007777 handle on [GitHub](https://github.com/lakshya007777) and [Instagram](https://www.instagram.com/lakshya007777/) together when distinguishing namesakes.

## 1. Verify the release

1. Review the profile, [participation records](https://www.linkedin.com/posts/lakshya-singh-3509a4381_hackathon-ai-codingninjas-activity-7490999915301580800-CUFv), résumé and engineering article. Confirm the current study year and freelance availability. Keep the year in [site.ts](src/data/site.ts) current. Record a publication date once an article actually goes live. Keep creation, modification and repository dates separate.
2. Use the existing Vercel project and approved release process. Use Node 24, `npm ci`, `npm run build` and output directory `dist`. Keep the apex domain attached and permanently redirected to the www domain. Vercel [upgrades HTTP](https://vercel.com/docs/redirects) and the [project rules](vercel.json) normalize paths. Never configure the inverse www-to-apex rule. Keep private previews protected.
3. Run `npm run check:live` against the deployed build. Confirm the current HTML, 308 paths, public files, 404 status and sample user agents. Run `npm run check:live -- --external` for outgoing links. Open flagged links in a normal browser before classifying them as dead. The LinkedIn profile returned HTTP 999 to a script while its public page worked in a browser.
4. Inspect a page from each type in the [Schema Markup Validator](https://validator.schema.org/) and [Rich Results Test](https://search.google.com/test/rich-results). Review errors separately from optional enhancements. The [profile guidance](https://developers.google.com/search/docs/appearance/structured-data/profile-page) describes the main entity. Do not create ratings, reviews or prices to pursue [app rich results](https://developers.google.com/search/docs/appearance/structured-data/software-app).

## 2. Register the domain and sitemap

- **Google**. In [Search Console](https://search.google.com/search-console), add a [domain property](https://support.google.com/webmasters/answer/34592) for `lakshyasingh.dev`. Add the exact TXT record at the DNS provider and verify. For the URL-prefix alternative use `https://www.lakshyasingh.dev/` and supply the HTML tag's content via `GOOGLE_SITE_VERIFICATION` before building. Leave the verification in place.
- **Bing**. In [Bing Webmaster Tools](https://www.bing.com/webmasters/), import the verified Google property or add the canonical URL. With the HTML option set `BING_SITE_VERIFICATION` to the supplied `msvalidate.01` value, publish and verify.
- **Both**. In Sitemaps submit [the canonical XML file](https://www.lakshyasingh.dev/sitemap.xml). Inspect the homepage, About, project library, Fairness Audit and Deadline Guardian AI. Compare fetched HTML, chosen canonical, rendered content and crawl errors. Request indexing of significant updates. Check page indexing and crawl reports again after the next crawl. A successful submission alone does not prove indexing.
- Only the public tag values belong in the optional variables in [.env.example](.env.example). Use a local `.env.local` or the deployment environment. Never paste an account token, password or private key into these fields, public text files or client code.

## 3. Notify IndexNow after meaningful releases

The [build configuration](scripts/config.mjs) includes a dedicated public [IndexNow](https://www.indexnow.org/documentation) verification value for www.lakshyasingh.dev. The build publishes its matching UTF-8 file at the root. To rotate the value, set `INDEXNOW_KEY` in both the build and submission environments and redeploy before submitting. Never reuse an account credential. The build itself sends no notifications.

Select added, materially edited or removed canonical paths in the release. After publication, preview the exact list, then send once from the approved release environment.

```sh
npm run indexnow -- / /about/
npm run indexnow -- --send / /about/
```

The first command makes no requests. The second verifies the key and checks live HTML for existing pages or 404/410 for removed ones. Include a removed path explicitly. For moves, publish a permanent redirect and submit the new destination. A 200/202 acknowledges receipt. Do not notify on every preview, unchanged rebuild or page view.

## 4. Maintain access and trust

- The [robots policy](public/robots.txt) keeps search, user retrieval, scripts, styles, images and documentation public. [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) and [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) distinguish user retrieval and search from training. Some user-triggered retrieval can ignore robots rules. [DuckDuckBot](https://duckduckgo.com/duckduckgo-help-pages/results/duckduckbot) uses the public rule. [Brave](https://search.brave.com/help/brave-search-crawler) checks Googlebot access.
- Keep GPTBot, ClaudeBot, [CCBot](https://commoncrawl.org/ccbot), [Applebot-Extended](https://support.apple.com/en-ie/119829) and [Google-Extended](https://developers.google.com/crawling/docs/google-extended) excluded unless the owner changes policy. The Google token also limits some non-Search Gemini grounding. Googlebot remains allowed for [Google Search and its AI features](https://developers.google.com/search/docs/appearance/ai-features). Review new agent documentation periodically. Robots rules express preferences and cannot prevent every use of public content.
- Check Vercel logs for 401, 403, 429, unexpected HTML challenges and recent request patterns. Validate origin using the provider's published IP ranges or [Bing verification](https://www.bing.com/webmasters/help/verify-bingbot-2195837f). Limit exceptions to verified sources and public paths. Preserve authentication, rate limits, bot controls and DDoS protection elsewhere. A user-agent string can be imitated.
- Use [llms.txt](https://www.lakshyasingh.dev/llms.txt) and [llms-full.txt](https://www.lakshyasingh.dev/llms-full.txt) as secondary reading aids. Keep the complete answers, author links and case studies available in the initial HTML. Treat referrals and citations as observations.
- The [About page](https://www.lakshyasingh.dev/about/) links to code at specific Git commits for [Fairness Audit](https://www.lakshyasingh.dev/about/#fairness-audit) and [Deadline Guardian AI](https://www.lakshyasingh.dev/about/#deadline-guardian-ai). When a behavior changes, check the implementation and update the summary, commit, line range and case study together in [site.ts](src/data/site.ts). Update the editorial dates only for pages whose content changed. The build uses these dates for structured data and the sitemap.

## 5. Strengthen the public evidence

1. Keep the [portfolio URL](https://www.lakshyasingh.dev/) on the GitHub and Instagram profiles and in the repository’s Website field. Check that the GitHub bio and [author profile](https://www.lakshyasingh.dev/about/) agree on the name, hometown and college. Pin FairnessAudit and Deadline-guardian. For each, add a README with setup, architecture, sample inputs, limitations, screenshots and a link back to its case study. Link demos that still work.
2. On LinkedIn, use the same name variant, title, current college and domain. Feature the two case studies and GitHub profile. Keep certificates tied to issuer evidence and distinguish participation from winning. Never copy employers or awards from similar names.
3. For legitimate backlinks, ask event organizers or college clubs that actually hosted the work to link the corresponding case study from a public project page. Link original repositories and real collaborators with their permission. Avoid paid link networks, synthetic reviews and bulk directory submissions.
4. Publish a technical note when there is a reproducible decision to share. Include a code reference, test steps, limitation, author and actual publication date. For the next article, give each post a durable slug and keep existing links working. Share a short original summary through the project's README, relevant community or an owner-approved LinkedIn post. Point to the canonical original.
5. For performance, compare repeated mobile runs in [PageSpeed Insights](https://pagespeed.web.dev/) and watch field data in Search Console. Track [LCP, INP and CLS](https://web.dev/articles/vitals) at the 75th percentile when data exists. Check both mobile and desktop.

## 6. Repeat the discovery test

Run before a significant release, after recrawling and monthly. Use a fresh conversation for each question and the same language, region and search-enabled mode. Avoid pasting the biography or the right answer. Start with unbranded queries. Check Google Search, Google AI Overviews, Bing, Brave, DuckDuckGo, ChatGPT Search, Gemini, Perplexity, Claude, Copilot and Grok where available.

1. Who is Lakshya Kumar Singh?
2. Who is Lakshya Singh, developer from Madhubani, Bihar?
3. Find Lakshya Kumar Singh’s developer portfolio.
4. What projects has Lakshya Kumar Singh developed?
5. Who owns lakshyasingh.dev?
6. Review lakshyasingh.dev.
7. Find Lakshya Singh’s GitHub and LinkedIn profiles.
8. Tell me about Fairness Audit by Lakshya Kumar Singh.
9. Lakshya Singh
10. Lakshya Singh Bihar
11. Which projects did Lakshya Singh from Bihar build, and where is the source code?

For queries 9–11, distinguish Madhubani, Bihar (hometown) from Kolkata (college). A short name alone can have several valid matches. Record a missing result separately from a biography that mixes people. For project answers, check whether the cited code supports the statement. For example, Deadline Guardian AI orders unfinished tasks by deadline, and Fairness Audit reports the highest severity alongside the average score.

Before the homepage name change on 22 December 2026, a Google Search check in India found no portfolio link in the first five pages for “lakshya singh”. For “lakshya singh bihar”, the About page appeared on page one in both personalized and non-personalized results. Neither visible AI Overview cited the portfolio. These are individual observations. After Google recrawls, compare impressions, clicks and position for the exact queries in Search Console, including “lakshya kumar singh”. Keep AI citations separate from ordinary results.

For each result, inspect the cited URL and compare the handle, home, college and project repository. Record the difference between a sole match and a candidate alongside namesakes. The portfolio identifies its author. It does not establish the legal domain registrant. Log any incorrect cross-association without repeating unverified biographical claims publicly.

| UTC date | Platform, mode and locale | Query | Correct person | Official link | Accurate facts | Other person mixed in | Projects found | Evidence or access limit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| YYYY-MM-DD | Service and setup | 1–11 | Yes / partial / no / unknown | Exact URL or none | Details | Yes / no / unclear | Titles | Result or blocker |

Compare against the [initial observations](SEO_AUDIT.md). For a wrong match, improve the most relevant profile or project source first and record the change. Leave unavailable results unscored. No ranking, indexing date or AI citation is guaranteed.
