# Arizona Lifts website

Static marketing site for Kristina Arizanović (personal trainer). Vue 3 + Vite + Vue Router + Vue I18n (EN/SR, Serbian in Latin script). No backend at runtime; `backend/` holds only stale build output (bin/obj). Hosted on Cloudflare Pages.

## Commands (run in `frontend/`)

pnpm is not on PATH on this machine; npm works the same.

- Install: `npm install`
- Dev: `npm run dev` (Vite on 127.0.0.1:5173). Root `Start-Dev.ps1` does the same.
- Build: `npm run build` → `frontend/dist`: client build, then an SSR build (`src/entry-server.js` → `.ssr/`, deleted afterwards), then `build/prerender.js` writes one HTML file per page. Root `Build.ps1` does the same.
- Check the built site with the `dist-preview` launch config (Vite preview serves `programs.html` at `/programs`, like Cloudflare Pages).
- Test: `npm test` (node:test over `tests/*.test.mjs`: locale key parity, content, SEO)
- Format: `npm run format` / `npm run format:check` (Prettier)
- No typecheck or lint step. Cloudflare Pages builds and deploys `main`; each PR gets a preview deployment. `public/_redirects` holds only the old `/sr` redirects, `public/_headers` the long cache for `/assets` and `/fonts` (rename a font file when it changes).

## Layout

- Three pages: `HomeView` (`/`, `/en`), `ProgramsView` (`/programs`) and `TransformationsView` (`/transformations`). The nav and footer link to them.
- Home only previews the other two: `ResultsPreview.vue` (id `transformations`) and `ProgramsPreview.vue` (id `programs`). Keep those ids, because older links use `/#programs` and `/#transformations`. Each preview row links to its card, e.g. `/programs#advanced` (the program id).
- `src/router/index.js` and `src/i18n/index.js` export factories, used by `main.js` (browser) and `entry-server.js` (prerender).
- Global `nav` CSS is scoped to `.header nav`. Any other `<nav>` (like the footer's) would otherwise become the mobile drop-down.
- `src/components/{home,layout,programs,transformations,common}` — PascalCase components, scoped styles.
- `src/config/site.js` — social and contact links. `src/config/socialPosts.js` — the three posts in the home social section.
- `src/content/*.json` — profile, programs, coaching copy per language. `src/locales/{en,sr}.json` — UI strings.
- `src/assets/styles/tokens.css` — colour tokens; headings Anton, body DM Sans.
- `frontend/README.md` has more detail on content and language rules.

## Rules

- Copy speaks as Kristina, in the first person, except metadata, alt text and the two intro texts that name her for search (a test checks packages, FAQ and disclaimer).
- The site is for women, like Kristina's Instagram bio: titles, descriptions, the hero line, the programs heading, the intro and "about" copy say "za žene" / "for women" (a test checks), and so do the share images. Never "samo za žene" (only), and never the bio's kilos-in-months promise: the site promises no fixed result or deadline.
- Every UI string goes in both `locales/en.json` and `locales/sr.json` with identical keys (a test enforces this).
- Program IDs and types must match across languages; prices are intentionally omitted.
- No runtime secrets or server services.

## Contact and client proof

- Every "message me" button uses `contactLinks.instagramMessage` (opens a DM), never the profile link; email links use `emailLink(subject, body)`. Both live in `src/config/site.js`.
- `.nav-cta` in `SiteHeader.vue` sits outside the `<nav>` so it stays visible when the menu collapses. Under 700px it floats bottom right and hides while the hero button is on screen (`composables/useHeroCta.js`) or the menu is open (the phone menu has its own message button), so two never show at once.
- `ContactStrip.vue` closes all three pages. Emails open with `contact.emailBody` (short questions) already filled in.
- A program's `mainFeatures` is how many benefits its card shows before "more benefits"; without it the card shows all.
- `TrainerFacts.vue` repeats facts from the "about" copy in `content/coaching.*.json`; change both together (a test checks). The home `meta.description` repeats "100+" and "3+" too. `CoachingGuide.vue` shows the first two "about" paragraphs and folds the rest.
- `ResultsPreview.vue` (home, under the facts) shows the first two photos in `transformations.json`, so keep that file ordered strongest first, plus the `progress-milestone` quote.
- Each review has a `quote` that must be a verbatim part of its `text` (a test checks). Never edit clients' words, and don't caption a photo with a duration or result unless the client's own message says it.
- `/transformations` mixes photos and messages (`content/clientCards.js`). A photo shares a card with a message only if it names it in `comment` in `transformations.json`, which means both came from the same client. The "over 20 kg" message stays right after that shared card, so it can't pass for another photo's caption (a test checks both).
- The column breaks in `TransformationsView.vue` are fixed (`:nth-child`), so cards don't jump when a message opens. After adding or removing cards, move the breaks until the columns are about equally long.

## Social feed section

`SocialFeed.vue` + `SocialPostCard.vue` show three posts from `config/socialPosts.js` (platform, id, date, short caption without hashtags). They are hand-picked, never fetched: Instagram has no tokenless API for an account's latest posts. Each card is a self-hosted cover + caption text; the Instagram/TikTok iframe loads only on click (no third-party requests, cookies or layout shift on page load). `tests/social.test.mjs` checks the data, posters and locale keys.

Updating a post: change its entry, add `public/images/social/ig-<id>.webp` or `tt-<id>.webp` (540x960 WebP, ~25-60 KB), run `npm test`.

- The section shows the year's three most-viewed posts across both platforms, most viewed first, and never the same video twice (a test compares captions). When a post is replaced, delete its cover. Skip covers that show other people's names or comments.
- View counts logged out: Instagram's `/arizonalifts/reels/` grid shows views on each tile but stops at 12 reels (login wall). The TikTok embed page JSON has `playCount` for its ~11 recent videos. The full tiktok.com profile shows a slider CAPTCHA, which the user must solve; for older posts ask the user to sign in or solve it in the Browser pane.
- TikTok photo carousels (cover URL contains `photomode`) have 4:5 covers: fit them whole over a blurred fill instead of cropping to 9:16, or the headline gets cut. TikTok's oEmbed confirms they play in `/player/v1/`.

- Finding the latest posts: logged-out tiktok.com profile pages fail to list videos, but `https://www.tiktok.com/embed/@arizonalifts` has the latest videos in its page JSON (`id`, `desc`, `coverUrl`). Instagram's profile grid works logged out; the cover is the `<video poster>` on `/p/<code>/embed/captioned/`. Both need a real browser; plain curl gets no captions.
- Dates come from the IDs: TikTok `id >> 32` = unix seconds; Instagram shortcode decoded base64 (`A-Za-z0-9-_`) `>> 23` + 1314220021721 = ms.
- No image tool is in the project. Convert covers with `sharp` installed in a scratch folder, not as a project dependency (the lockfile is pnpm, and pnpm is not installed here).
- Instagram iframes use `/p/<code>/embed/?cr=1&v=14&wp=540`; without those params the embed never posts its `MEASURE` height message.
- TikTok uses `/player/v1/<id>?autoplay=1` (9:16, same size as the cover).

## SEO

- Every page is prerendered: `build/prerender.js` replaces `index.html`'s `<!-- seo-head -->` block with that page's title, description, canonical, hreflang, Open Graph (share images `public/og-image-sr.jpg` and `og-image-en.jpg`, text included; `og-image.jpg` is only the Person photo in the JSON-LD) and JSON-LD (`headHtml` in `src/seo/metadata.js`, `src/seo/structuredData.js`: WebSite, WebPage, Person with credential and `sameAs`, two Services in Serbia), and puts the rendered app in `#app`. Output: `index.html`, `programs.html`, `transformations.html`, `en.html`, `en/programs.html`, `en/transformations.html`. Cloudflare Pages serves `/en` from `en.html`. Unknown paths get the prerendered `404.html` or `en/404.html` with status 404. Serbian pages also preload the latin-ext fonts (š, đ, č, ć, ž).
- The hero slogan carries `data-nosnippet`, so Google's preview text doesn't open with it; the line above it says what Kristina does, for whom and where. The tab icon (`favicon.svg`, `favicon.ico`, `favicon-96.png`) and `apple-touch-icon.png` are the same dumbbell: change all four together and keep the file names.
- `main.js` hydrates when `#app` has content (`createSSRApp`) and does a plain mount on the dev server. Code that reads `window` or `document` belongs in `onMounted`. Text that can differ between build and visit (the year, formatted dates) gets `data-allow-mismatch="text"`. `<Teleport to="body">` output goes at the start of `<body>`, because Vue hydrates it from there.
- To debug a hydration mismatch, temporarily add `define: { __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'true' }` to `vite.config.js`, then build and read the console.
- At runtime `applyMetadata` updates title, description, canonical and hreflang after client-side navigation. Per-page copy lives in `locales/*.json` `meta` (`home`/`description`, `programs`/`programsDescription`, `transformations`/`transformationsDescription`); tests cap titles at 60 characters and descriptions at 160.
- Serbian copy says "online", never "onlajn" (that's what people search for; a test checks it).
- In-person training is in Belgrade (Novi Beograd, Zemun) at Gym Plus, or by arrangement at other gyms (Mega Gym, Iron Republic). This appears in the titles, descriptions, hero, the personal-training text and the FAQ in both languages, plus `trainingAreas` in `structuredData.js`. Update all of them together. A Google Business Profile isn't set up yet.
- The sitemap (all six URLs) and robots.txt are emitted by `build/seo.js`.
- URLs: Serbian is the default at the bare paths (`/`, `/programs`, `/transformations`), English under `/en`. Old `/sr/*` URLs 301 to the bare paths (`public/_redirects` + router). Build links with `localeParams(locale)` from `src/i18n/locale.js`, never `params: { locale }`. The URL alone picks the language (no browser detection): auto-redirecting `/` made Google flag `/en` as a duplicate.
- Run Prettier only on the files you changed: `npx prettier --write src` on Windows rewrites CRLF line endings in every untouched file.

## CI

`.github/workflows/ci.yml` calls the shared `node-ci.yml` in `MiloshMilinkov/.github` with `working-directory: frontend`: it runs `npm test` and `npm run build`, plus a gitleaks scan. Check runs with `gh run list -L 3`.
