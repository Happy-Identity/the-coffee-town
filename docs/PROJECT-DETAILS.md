THE COFFEE TOWN – WEBSITE PROJECT DETAILS
=========================================

LINKS
-----
Website (live):   https://happy-identity.github.io/the-coffee-town/
Code (GitHub):    https://github.com/Happy-Identity/the-coffee-town
Tip: press Ctrl+Shift+R after opening to see the newest version.

The website updates automatically every time a change is saved to GitHub (about 1–2 minutes).


ABOUT THE BUSINESS (content used on the site)
---------------------------------------------
- The Coffee Town: a 4th-generation coffee-estate homestay near Mullayanagiri, Chikmagalur.
- A real two-storey family house inside the plantation.
  (Words never used on the site: bungalow, cottage, villa, glass, pool, deck.)
- Rooms (per person; "with food" = breakfast and dinner):
    Couple Room   ₹1,500 with food · ₹1,000 stay only · max 2 guests · minimum charge ₹2,000
    Family Room   ₹1,400 with food · ₹900 stay only · 3–4 guests · minimum charge ₹2,700
    Dormitory     ₹1,300 with food · ₹800 stay only · 6–15 guests · minimum charge ₹4,800
  (edit in lib/rooms.js – every room card and room page reads from there)
- Bookings: through WhatsApp.
- Coffee: "coming soon".


HOME PAGE – SCROLL FILM (top of the page) – homestay first, coffee last (client request, 7 Dec)
-----------------------------------------
How it works: the film follows the scroll. Scroll down = camera flies forward through the estate,
scroll up = it rewinds, stop = it pauses. Laptops and phones get their own version.

Scene                         Image file                               Caption on the site
1. Coffee cherries            01-coffee-cherries.png                   "A 4th-generation coffee estate · Chikmagalur"
                                                                       Grown on the slopes of Mullayanagiri.
2. Sunrise over misty hills   02-sunrise-misty-hills.png               "Into the estate"
                                                                       Arabica at 3,400 ft, wrapped in morning mist.
3. Misty valley & plantation  03-misty-valley-plantation.png           "Walk the plantation"
                                                                       Trails through the coffee, mist on every slope.
4. House by day               04-house-golden-hour.png (+ tall)        "Your home on the estate"
                                                                       A two-storey family house, right in the plantation.
5. House at night             05-house-moonlit.png (+ tall)            "Evening on the estate"
                                                                       Golden evenings, moonlit nights.
6. Finale                     06-golden-emblem.png                     Buttons: "Book your stay" · "See the rooms"

Films (made from the images above):
- home-film-laptop-1440x810.mp4   (laptops and wide screens)
- home-film-phone-720x1560.mp4    (phones and narrow windows; uses the tall house images)
No sound.


HOME PAGE – STATEMENT (after the film)
--------------------------------------
Label: "Our story"
Sentence (words light up in gold as you scroll, dim again when scrolling up):
"For four generations, our family has grown coffee on the slopes of Mullayanagiri.
 Stay in the house among the plants, wake to the mist, and drink your coffee where it grows."


OTHER ANIMATIONS ON THE SITE
----------------------------
- Logo loading screen: plays every time the home page opens (also after clicking the logo).
- Smooth scrolling on laptops (Lenis).
- Text, buttons and photos slide in as you scroll and reverse when scrolling up.
- Photos drift gently with the scroll (parallax).
- Thin gold progress line at the top of every page.
- Stay → Coffee stacking section on the home page.
- "A day at The Coffee Town" photos move automatically (every 2.2 s) and can be dragged.
- Guest reviews change automatically (every 4 s).
- Gold hover colour on links, buttons and FAQ questions.


DESIGN
------
Fonts:   Cormorant (500, with italic accents) for headings · Jost for body text · Bodoni Moda for numbers
Colours: Gold #e0a43a · Light gold #f2c25f / #f5cf7a · Dark background #0b0a09 · Cream text #f6f1e8
Logo:    emblem-navbar.png (top menu) · logo-footer.png (footer)


CLIENT CONTACT DETAILS (received 7 Dec)
- Moonlit Homestay, Mylimane Road, near Government School, Joladalu, Karnataka 577130
- Call / WhatsApp: +91 88844 40537
- Email: MoonlitHomestay@gmail.com
- Instagram: https://www.instagram.com/moonlit_homestay_ckm/
- Map: https://www.google.com/maps?q=13.3215848,75.6986742
(all in site.config.js)

STILL NEEDED FROM THE CLIENT
----------------------------
- Official email address and phone / WhatsApp number
- Full business address + Google Maps link
- Social media links (Instagram, Facebook, Google Business, others)
- Domain name and domain/DNS access (or confirmation that they will connect it)
- Confirmation of room prices, check-in/check-out times and FAQ answers


OPTIONAL UPGRADE
----------------
For real moving mist/leaves in the film: make the 4 Google Flow clips using
coffee-town-flow-prompts.txt, download each one as "Upscaled (1080p)", and send them over.
They can be dropped into the same scroll player.


GO-LIVE CHECKLIST (when the client approves)
--------------------------------------------
[ ] Client approves the current design on https://happy-identity.github.io/the-coffee-town/
[ ] Add the client's details: email, phone/WhatsApp number, address, Google Maps link, social media links
[ ] Replace any placeholder photos with the client's real photos (estate, house, rooms, coffee)
[ ] Confirm room prices, check-in/check-out times and FAQ answers
[ ] Remove the test page /pages/demo/ (only used to show options)
[ ] Connect the client's domain:
      1. In GitHub: repo Settings → Pages → Custom domain → enter the domain (e.g. www.thecoffeetown.in) → Save
      2. At the domain company (GoDaddy, Hostinger, etc.), add these DNS records:
           CNAME   www   →  happy-identity.github.io
           A       @     →  185.199.108.153
           A       @     →  185.199.109.153
           A       @     →  185.199.110.153
           A       @     →  185.199.111.153
      3. Wait for the check to pass, then tick "Enforce HTTPS"
      4. The site's code then needs its base path changed from /the-coffee-town to / (Claude can do this)
[ ] Final check on laptop and phone, then share the new link with the client
