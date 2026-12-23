# Client transformations

The section has an image-only gallery followed by an independent collection of client messages.

- Edit transformations.json to add or reorder gallery images. Each item has a unique id, an image path, and en/sr alt text.
- Edit testimonials.json to add or reorder comments. Each item has a unique id, screenshot image path, source filename, and en/sr title, quote and text. The card shows the quote, a verbatim part of the text; the full text and the screenshot open on click. English text is a translation of the original message. Transcriptions omit decorative emojis.
- Store files in frontend/public/images/transformations and reference them with /images/transformations/filename.
- Save images as WebP, at most 1000px wide (quality ~80 for photos, ~85 for message screenshots), and set `width`/`height` to the file's real pixel size so the layout doesn't shift.
- Order transformations.json strongest first: the first two photos also appear near the top of home.
- Photos and screenshots are shown at their full aspect ratio (the home preview crops to a square). Gallery and comment images load lazily.

The six gallery files are from the supplied images to use folder. The four selected comments come from IMG_2624.jpeg, IMG_7212.jpeg, IMG_0862.jpeg, and IMG_8906.jpeg. Their headings are editorial summaries. Comments are not assigned to particular gallery photos.

Update September 8: added three gallery photos and three client messages supplied that day, preserving existing entries. The gallery now contains nine images and the comments collection contains seven messages. Each new record stores its source filename.

Update December 23: transformation-01 and transformation-05 were recomposed as side-by-side pairs (`-pair.webp`). In 05 the right photo was turned upright and the left one cropped to the same framing at the same scale; only cropping, rotation and resizing were used. The message that was above the photos in 05 is now the `first-month` comment. The originals are in the git history.
