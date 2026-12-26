Dheeraj & Lakshmi Priyanka - wedding invitation website
=======================================================

Pages
  /           main temple invitation (index.html) - share with all guests
  /family/    green invitation with the extra pre-wedding events - close family only
  /classic/   earlier classic design

Contents
  index.html   main temple invitation (open it in a browser to preview)
  scenes/      temple walk images (gopuram, doors, corridor, mandapam, bell)
  thumb.jpg    link preview image (1200x630)
  assets/      shared engagement photos, couple animations, and background MP3
  family/      family invitation with its own style.css and script.js (uses ../assets/)
  assets/invited-by-family.jpg  family photograph shown on the green invitation

The /family/ page is not linked from the main invitation and asks search engines
not to index it. Anyone with the link can still open it.

Hosting
  The repository root is published with GitHub Pages.
  If the public URL changes, update og:url and og:image in index.html.

Family events
  Edit the "events" section in family/index.html. Mehandi, Odugu & Snathakam,
  and Vratam use 10:00 AM as a placeholder. Haldi follows Pellikoduku.

Replacing photos
  Both invitations share the photos in assets/.
  The original "How it began" portrait is how-it-began.jpg.

Couple guides
  Both invitations use couple-welcome.webp at the entrance.
  Dheeraj's solo guide uses dheeraj-invite-gesture.webp after the wedding details.
  The curtain reveal uses couple-scroll.webp when it comes into view.
  The blessing section uses couple-talambralu.webp to show the rice exchange.
  The blessing button still triggers the interactive rice shower.
  Keep the matching -still.png images for guests who prefer reduced motion.

Music
  The background track loops from assets/wedding-music.mp3.
  The temple bell sound is generated in the browser.
