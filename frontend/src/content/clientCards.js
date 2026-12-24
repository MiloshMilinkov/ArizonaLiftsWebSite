// The cards on the transformations page, photos and messages mixed. A photo that names a message
// in `comment` shares its card, because both come from the same client. Nothing ties the other
// messages to a photo, so each one gets its own card after a photo, in file order.
export function clientCards(photos, comments) {
  const paired = new Set(photos.map((photo) => photo.comment))
  const others = comments.filter((comment) => !paired.has(comment.id))
  const cards = photos.flatMap((photo, index) => {
    const card = { photo, comment: comments.find((comment) => comment.id === photo.comment) }
    return others[index] ? [card, { comment: others[index] }] : [card]
  })
  return [...cards, ...others.slice(photos.length).map((comment) => ({ comment }))]
}
