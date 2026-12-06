// Best-received posts of the year shown in the home page social section, most viewed first.
// Keep three of each, and never the same video on both platforms. For every post:
// - id: Instagram code after /p/ or /reel/ in the post URL, or TikTok number after /video/.
// - date: publish date (YYYY-MM-DD).
// - caption: one or two short sentences from the post, without hashtags (shown as page text).
// - poster: add public/images/social/ig-<id>.webp or tt-<id>.webp (540x960; check the headline isn't cropped).
// Picked 2026-12-06 from views visible logged out (September to December 2026).
export const instagramPosts = Object.freeze([
  {
    id: 'Dd_gb1-gO3o',
    date: '2026-10-02',
    caption: 'Komentariši „TRENING” i šaljem ti besplatan primer treninga za gornji deo tela.',
  },
  {
    id: 'DeJXa5Fg7ch',
    date: '2026-10-06',
    caption:
      'Brzi trening za stomak: 4 vežbe po 10 ponavljanja, 2–3 kruga uz kratku pauzu između krugova.',
  },
  {
    id: 'Dehcm3RA0iK',
    date: '2026-10-15',
    caption:
      'Proteinske plazma kuglice: kremaste iznutra, čokoladne spolja i savršene uz kafu ili kao brza slatka užina.',
  },
])

export const tiktokVideos = Object.freeze([
  {
    id: '7686528628053642503',
    date: '2026-09-17',
    caption:
      'Kupovina namirnica ne mora da izgleda kao korpa puna „dijetalne hrane”. Ovo su namirnice koje iznova kupujem u Lidlu.',
  },
  {
    id: '7688442112072748306',
    date: '2026-09-22',
    caption:
      'Part 2 namirnica koje najčešće kupujem u Lidlu kada želim da smršam: zasitni obroci koji se lako uklapaju u kalorijski deficit.',
  },
  {
    id: '7688014685790145810',
    date: '2026-09-21',
    caption:
      'Plan treninga možeš da pronađeš na internetu. Ali online mentorstvo nije samo plan: to su podrška, nadzor i proces napravljen za tebe.',
  },
])

// Everything else about a post is derived from its platform and id.
export const socialPlatforms = Object.freeze({
  instagram: {
    name: 'Instagram',
    posts: instagramPosts,
    poster: (id) => `/images/social/ig-${id}.webp`,
    url: (id) => `https://www.instagram.com/p/${id}/`,
    // cr/v/wp are the params Instagram's embed.js adds; without them the frame never reports its height.
    embed: (id) => `https://www.instagram.com/p/${id}/embed/?cr=1&v=14&wp=540`,
  },
  tiktok: {
    name: 'TikTok',
    posts: tiktokVideos,
    poster: (id) => `/images/social/tt-${id}.webp`,
    url: (id) => `https://www.tiktok.com/@arizonalifts/video/${id}`,
    embed: (id) => `https://www.tiktok.com/player/v1/${id}?autoplay=1&description=1&rel=0`,
  },
})
