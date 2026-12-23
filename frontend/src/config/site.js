export const socialLinks = Object.freeze({
  instagram: 'https://www.instagram.com/arizonalifts/',
  tiktok: 'https://www.tiktok.com/@arizonalifts',
})

export const contactLinks = Object.freeze({
  instagramMessage: 'https://ig.me/m/arizonalifts/',
  email: 'arizonalifts@gmail.com',
})

export function emailLink(subject) {
  return 'mailto:' + contactLinks.email + '?subject=' + encodeURIComponent(subject)
}
