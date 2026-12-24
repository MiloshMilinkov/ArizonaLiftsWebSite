export const socialLinks = Object.freeze({
  instagram: 'https://www.instagram.com/arizonalifts/',
  tiktok: 'https://www.tiktok.com/@arizonalifts',
})

export const contactLinks = Object.freeze({
  instagramMessage: 'https://ig.me/m/arizonalifts/',
  email: 'arizonalifts@gmail.com',
})

// Mail apps expect CRLF line breaks in a prefilled body.
export function emailLink(subject, body) {
  return (
    'mailto:' +
    contactLinks.email +
    '?subject=' +
    encodeURIComponent(subject) +
    '&body=' +
    encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))
  )
}
