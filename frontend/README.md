# Frontend

[![CI](https://github.com/MiloshMilinkov/ArizonaLiftsWebSite/actions/workflows/ci.yml/badge.svg)](https://github.com/MiloshMilinkov/ArizonaLiftsWebSite/actions/workflows/ci.yml)

Vue 3 with Composition API, Vue Router, Vue I18n, and Vite. This is a static site with no API dependency.

## Structure

```text
src/
  assets/           Hero images, shared styles, and design tokens
  components/       Home, layout, programs, transformations, and common components
  composables/      Localized content and hero button state
  config/           Contact and social links, social posts, slideshow, site origin
  content/          Profile, packages, coaching copy, client photos and messages
  i18n/             Language registration and localized paths
  locales/          English/Serbian UI translations
  router/           Locale-aware routes
  seo/              Page metadata and structured data
  views/            HomeView, ProgramsView, TransformationsView, NotFoundView
  App.vue           Application shell
  main.js           Browser entry; hydrates the prerendered page
  entry-server.js   Entry for the prerender build
build/              Prerendering, sitemap, and robots.txt
public/             Fonts, icons, images, and Cloudflare Pages redirects and headers
tests/              Content, language, image, SEO, and social feed checks
```

## Conventions

Use PascalCase for Vue components, camelCase for JS modules, and lowercase directories. Use @/ for src imports, props/events between components, and scoped component styles. Theme tokens live in assets/styles/tokens.css. Headings use Anton; body copy uses DM Sans.

## Content and languages

Edit content/en.json and content/sr.json for the trainer profile and mentorship records. UI labels remain in locales/en.json and locales/sr.json. These are different types of content, both owned by the frontend. useSiteContent exposes computed profile/programs; switching locale changes them synchronously without fetching.

Keep program IDs and type fields identical across languages: online contains Basic, Advanced, and Premium, personal contains the 1:1 offering. Advanced adds messaging, nutrition-habit guidance, and a monthly 30-minute video consultation to Basic, and Premium adds one in-person session to Advanced. Prices are intentionally omitted.

Serbian is the default and lives at the bare URLs (/, /programs, /transformations); English lives under /en. Old /sr URLs redirect permanently to the bare ones (`public/_redirects` and the router). The URL alone decides the language. Serbian uses Latin script. Unknown content locales fall back to English. Adding a language requires content, UI translations, locale registration, route support, and a language-switch option.

## Slideshow and contact

Add numbered photos under assets/images/hero. Photos rotate every five seconds, pause on mouse hover, with the pause button, or when the tab is hidden, and respect reduced-motion preferences. Failed images are skipped. Images fill a stable frame with cropping. Changing photos requires a production rebuild.

MentorshipContact shows an Instagram DM button with an email link below it. The email subject uses the selected package and language, and its body starts with a few short questions. Messages are sent by the visitor's external app, never by this website.

## Commands and hosting

Run pnpm dev, pnpm build, pnpm preview, pnpm test, pnpm format, or pnpm format:check from this directory. The root PowerShell scripts run only the frontend. Deploy dist to Cloudflare Pages with its generated 404.html and en/404.html intact. Keep public/_redirects for legacy Serbian URLs. Vite preview does not emulate Pages status codes or redirects. No runtime secrets or server services are needed.
