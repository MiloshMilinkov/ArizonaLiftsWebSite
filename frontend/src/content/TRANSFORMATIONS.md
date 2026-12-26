# Client transformations

The page mixes photos and client messages: after each photo comes the next message, in file order (`clientCards.js`).

- Edit transformations.json to add or reorder gallery images. Each item has a unique id, an image path, and en/sr alt text. Add `comment` with a message id only when that message came from the client in the photo; the two then share a card.
- Edit testimonials.json to add or reorder comments. Each item has a unique id, screenshot image path, source filename, and en/sr title, quote and text. The card shows the quote, a verbatim part of the text; the full text and the screenshot open on click. English text is a translation of the original message. Transcriptions omit decorative emojis.
- Store files in frontend/public/images/transformations and reference them with /images/transformations/filename.
- Save images as WebP: photos at most 800px wide (quality ~72, ideally under 70 KB), message screenshots at most 1000px (quality ~85). Set `width`/`height` to the file's real pixel size so the layout doesn't shift.
- Order transformations.json strongest first: the first two photos also appear near the top of home.
- Photos and screenshots are shown at their full aspect ratio (the home preview crops to a square). Gallery and comment images load lazily, except the first photo, which is on screen when the page opens.
- After adding or removing cards, move the column breaks in `TransformationsView.vue` so the columns stay about equally long.

The six gallery files are from the supplied images to use folder. The four selected comments come from IMG_2624.jpeg, IMG_7212.jpeg, IMG_0862.jpeg, and IMG_8906.jpeg. Their headings are editorial summaries. Comments are not assigned to particular gallery photos.

Update September 8: added three gallery photos and three client messages supplied that day, preserving existing entries. The gallery now contains nine images and the comments collection contains seven messages. Each new record stores its source filename.

Update December 23: transformation-01 and transformation-05 were recomposed as side-by-side pairs (`-pair.webp`). In 05 the right photo was turned upright and the left one cropped to the same framing at the same scale; only cropping, rotation and resizing were used. The message that was above the photos in 05 is now the `first-month` comment. The originals are in the git history.

Update December 24: photos and messages are mixed on one page. 05 and `first-month` share a card, the only known photo and message from the same client.
