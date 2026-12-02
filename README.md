# The Coffee Town: Next.js website

This is an exact copy of the Shopify site (Horizon theme with the Coffee Town design), rebuilt in **Next.js + React**.

- The HTML of every section was produced by running the theme's own Liquid code with the real Shopify settings, then turned into React components.
- The stylesheets (`nx.css`, `noire.css`, `base.css`) and the animation script (`nx.js`) are copied unchanged from Shopify.
- Because of that, the site looks and moves the same as on Shopify.

## Run it on Windows

You need **Node.js** once. Install the LTS version from https://nodejs.org, then close and reopen PowerShell.

```powershell
cd $HOME\Downloads\coffee-town-next
npm install
npm run dev
```

Open **http://localhost:3000**. The page reloads every time you save a file.

To open it in VS Code: `code .`

## Make the photos local (do this once)

The 7 real estate photos and the logo are already in `public/images`. The other photos (moon, aerial view, cherries and so on) still load from the Shopify CDN. To download them into the project, so the site no longer depends on Shopify:

```powershell
npm run images
```

## Settings: WhatsApp, email, forms

Open **`site.config.js`**:

| Setting | What it does |
|---|---|
| `whatsapp` | Number with country code, digits only, e.g. `918884440537`. All "Book now" buttons, the booking bar and the enquiry form open WhatsApp with the details filled in. |
| `email` | Used when WhatsApp isn't set: forms open the visitor's email app addressed to you. |
| `formspreeId` | Optional, free at https://formspree.io. Enquiries and "notify me" sign-ups are emailed to you automatically. |

## Where things are

```
app/                      One folder per page (same URLs as Shopify)
  page.jsx                Home  →  /
  pages/stay/page.jsx     /pages/stay   (also our-story, gallery, coffee, contact, booking-cancellation-policy)
  pages/rooms/…/page.jsx  The three room pages
  policies/privacy-policy Privacy page
  not-found.jsx           404 page
  layout.jsx              Shared <head>, preloader, page curtain, fonts
  styles/                 Theme CSS, copied from Shopify (nx.css is the main design file)
components/
  Header.jsx, Footer.jsx  Shared on every page
  Loader.jsx              Logo preloader (once per visit)
  home/Hero.jsx …         One file per section. Edit the text right inside these files.
public/
  images/                 Photos and logo
  assets/nx.js            All animations (copied from Shopify)
  assets/forms.js         Sends forms to WhatsApp / Formspree / email
  assets/coffee-town-hero-1080.mp4    Home hero video (laptops/desktops)
  assets/coffee-town-hero-720.mp4     Home hero video (phones)
  assets/coffee-town-intro.mp4        Preloader logo video
site.config.js            WhatsApp number, email, Formspree
```

**To change text:** search for it in VS Code with Ctrl + Shift + F, change it and save.
**To change a photo:** put the new file in `public/images` and change the file name in the component, in `img("…")`.
**Room prices:** search for `₹6,800`, `₹8,400` and `₹11,500`. Each appears on the home page, the Stay page and the room pages.

## Put it online (free)

**Vercel (easiest):**
1. Upload this folder to a GitHub repository. Leave out `node_modules`, `.next` and `out`; `.gitignore` already does this.
2. On https://vercel.com: **Add New → Project → Import** the repository → **Deploy**. No settings to change.
3. Add your domain under **Settings → Domains**.

**Netlify:** import the repository. Build command `npm run build`, publish folder `out`.

**Any static host:** run `npm run build` and upload the `out` folder.

GitHub Pages also works, but only on a custom domain or a `username.github.io` repository, because all links start at `/`.

## Same as Shopify, except

- **Fonts** (Cormorant, Jost, Bodoni Moda) load from Google Fonts instead of Shopify's font server. They are the same typefaces.
- **Forms** go to WhatsApp, Formspree or email, because there is no Shopify inbox.
- **Privacy page:** rewritten for a non-Shopify site. Shopify's auto-generated policy talked about Shopify payments, so it no longer applied.
- **Page addresses** are the same as Shopify (`/pages/stay`, `/pages/contact`…), except the rooms, which now match their names: `/pages/rooms/estate-double-room`, `/pages/rooms/cosy-couple-room`, `/pages/rooms/group-hall`.
