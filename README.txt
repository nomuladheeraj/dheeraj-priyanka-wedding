Dheeraj & Lakshmi Priyanka - wedding invitation website
=======================================================

Pages
  /                    main temple invitation (index.html) - share with all guests
  /family/             green invitation from the groom's family
  /family/?side=bride  green invitation from the bride's family
  /classic/            earlier classic design

Contents
  index.html   main temple invitation (open it in a browser to preview)
  scenes/      temple walk images (gopuram, doors, corridor, mandapam, bell)
  thumb.jpg    link preview image (1200x630)
  assets/      shared engagement photos, couple animations, and background MP3
  family/      family invitation with its own style.css and script.js (uses ../assets/)
  assets/invited-by-family.jpg  family photograph shown on the green invitation
  assets/invited-by-bride.jpg   latest Downloads photo shown on the bride's invitation

Neither green invitation is linked from the main invitation, and both ask
search engines not to index them. Anyone with a link can still open either one.

Hosting
  The repository root is published with GitHub Pages.
  If the public URL changes, update og:url and og:image in index.html.

Family events
  Edit the "events" section in family/index.html. Bride-specific copy and venues
  use data-bride-text. Odugu & Snathakam appear only on the groom's invitation.
  Mehandi, Odugu & Snathakam, and Vratam use 10:00 AM as a placeholder.
  Haldi follows Pellikoduku or Pellikuthuru.

Replacing photos
  The groom's green invitation uses assets/invited-by-family.jpg.
  The bride's green invitation uses assets/invited-by-bride.jpg.
  Its welcome portrait uses assets/bride-welcome-portrait.jpg.
  The original "How it began" portrait is how-it-began.jpg.

Couple guides
  The temple and both green invitations use couple-welcome.webp at the entrance.
  The bride's green invitation lists Priyanka first and uses
  priyanka-invite-gesture.webp below the family photo in "Invited by".
  The cover and welcome name order are set before the main script loads.
  The groom's green and temple invitations use dheeraj-invite-gesture.webp
  after the wedding details.
  The curtain reveal uses couple-scroll.webp when it comes into view.
  The blessing section uses couple-talambralu.webp to show the rice exchange.
  The blessing button still triggers the interactive rice shower.
  Keep the matching -still.png images for guests who prefer reduced motion.

Music
  The background track loops from assets/wedding-music.mp3.
  The temple bell sound is generated in the browser.
