// The year's three most-viewed posts across Instagram and TikTok, for the home page social section,
// most viewed first. Never show the same video twice. For every post:
// - platform: a key of socialPlatforms below.
// - id: Instagram code after /p/ or /reel/ in the post URL, or TikTok number after /video/.
// - date: publish date (YYYY-MM-DD).
// - caption: one or two short sentences from the post, without hashtags (shown as page text).
// - poster: add public/images/social/ig-<id>.webp or tt-<id>.webp (540x960; check the headline isn't cropped).
// Picked 2026-12-06 from views visible logged out (September to December 2026): 202K, 109K and 55K.
export const socialPosts = Object.freeze([
  {
    platform: 'instagram',
    id: 'Dd_gb1-gO3o',
    date: '2026-10-02',
    caption: 'Komentariši „TRENING” i šaljem ti besplatan primer treninga za gornji deo tela.',
  },
  {
    platform: 'tiktok',
    id: '7686528628053642503',
    date: '2026-09-17',
    caption:
      'Kupovina namirnica ne mora da izgleda kao korpa puna „dijetalne hrane”. Ovo su namirnice koje iznova kupujem u Lidlu.',
  },
  {
    platform: 'tiktok',
    id: '7688442112072748306',
    date: '2026-09-22',
    caption:
      'Part 2 namirnica koje najčešće kupujem u Lidlu kada želim da smršam: zasitni obroci koji se lako uklapaju u kalorijski deficit.',
  },
])

// Everything else about a post is derived from its platform and id.
export const socialPlatforms = Object.freeze({
  instagram: {
    poster: (id) => `/images/social/ig-${id}.webp`,
    url: (id) => `https://www.instagram.com/p/${id}/`,
    // cr/v/wp are the params Instagram's embed.js adds; without them the frame never reports its height.
    embed: (id) => `https://www.instagram.com/p/${id}/embed/?cr=1&v=14&wp=540`,
  },
  tiktok: {
    poster: (id) => `/images/social/tt-${id}.webp`,
    url: (id) => `https://www.tiktok.com/@arizonalifts/video/${id}`,
    embed: (id) => `https://www.tiktok.com/player/v1/${id}?autoplay=1&description=1&rel=0`,
  },
})
