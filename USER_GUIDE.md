# VERRE — Complete Template User & Customization Guide

Welcome! Thank you for choosing **VERRE**, a luxury fine-dining & wine bar website template built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth scrolling.

This guide walks you through everything—from running the site on your computer in 5 minutes, rebranding text and photos in one file, connecting real email notifications without a backend, to publishing your site online for free.

---

## 1. What’s Inside (Pages & Project Structure)

### Included Pages
| Route | Page File | Highlights |
|---|---|---|
| `/` | `src/pages/Home.jsx` | Arch Curtain scroll hero, editorial philosophy with parallax, dish marquee, tabbed menu with cursor-following dish preview, 3-pillar accordion spaces gallery, warm-cream press quotes, and shared-backdrop hours & map section. |
| `/menu` | `src/pages/MenuPage.jsx` | 4-corner floating photo hero banner, highlighted Tasting Menu cards, category & dietary filters (`Chef's Pick`, `Vegetarian`), and cursor-following dish preview. |
| `/spaces` | `src/pages/SpacesPage.jsx` | Interactive SVG architectural floor plan synced to room previews, detailed room showcases, and a Private Dining inquiry form that pre-selects the chosen room. |
| `/reservations` | `src/pages/ReservationsPage.jsx` | Sticky policy & dress-code panel paired with an extended table booking form (party size, date, seating time pills, special occasion, dietary notes). |
| `/contact` | `src/pages/ContactPage.jsx` | Coordinates, department emails, Google Maps link, and direct contact message form. |
| `*` | `src/pages/NotFoundPage.jsx` | Custom editorial `404` page (*"This table isn’t set yet."*). |

### Folder Layout
```text
├── public/
│   ├── images/             # All local photos (hero, chef, 18 dishes, 3 spaces)
│   └── _redirects          # SPA routing rule for Netlify (/* /index.html 200)
├── src/
│   ├── components/
│   │   ├── Footer.jsx      # 3-column footer, newsletter form, and giant VERRE wordmark
│   │   ├── Header.jsx      # Sticky glass header (auto-reveals after Home Hero scroll) + mobile drawer
│   │   ├── IntroCurtain.jsx# Opening brand curtain animation
│   │   ├── ReservationForm.jsx # Shared table booking form (compact & extended modes)
│   │   ├── Reveal.jsx      # Reusable Framer Motion scroll animations
│   │   └── SmoothScroll.jsx# Lenis smooth scrolling + scroll-to-top on route change
│   ├── data/
│   │   └── siteConfig.js   # ★ MAIN FILE TO EDIT: all text, menu items, hours, images, & form keys
│   ├── pages/              # Route page components
│   ├── utils/
│   │   └── formSubmit.js   # Zero-backend email submission helper (Formspree / Web3Forms / Demo)
│   ├── App.jsx             # Router & global layout wrapper
│   ├── index.css           # Tailwind CSS v4 theme tokens, marquee, & shimmer keyframes
│   └── main.jsx            # App entry point
├── index.html              # Page title, meta description, & Google Fonts links
├── package.json            # Dependencies & npm scripts
└── vite.config.js          # Vite + React + Tailwind v4 configuration
```

---

## 2. Quick Start (Run Locally in 5 Minutes)

### Prerequisites
- Install **Node.js (v18 or newer)** from [nodejs.org](https://nodejs.org/).
- A code editor such as **VS Code**.

### Steps
Open a terminal inside the project folder and run:

```bash
# 1. Install all dependencies
npm install

# 2. Start the local preview server
npm run dev
```

Open the URL printed in your terminal (usually `http://localhost:5173/`) to preview the site live. Any edits you save will update in the browser automatically.

### Build & Preview Production Files
Before deploying, test the optimized production build:

```bash
# Build production files into the dist/ folder
npm run build

# Preview the production build locally
npm run preview
```

---

## 3. Rebrand Everything in `src/data/siteConfig.js`

You do **not** need to touch React components to update your restaurant’s content. Nearly every text string, image path, menu item, and opening hour lives in **`src/data/siteConfig.js`**.

### A. Brand Identity (`brand`)
Edit lines `25–37` in `src/data/siteConfig.js`:
- `name`: Your restaurant name (shown in Header, Footer, and giant bottom wordmark).
- `tagline`, `eyebrow`, `seasonLabel`: Short editorial labels.
- `heroHeadlineLead`, `heroHeadlineItalic`, `heroHeadlineEnd`: The 3-part Hero headline locked to center alignment (`HEARTH` `&` `CELLAR`). Keep the left and right words roughly balanced in length so the center symbol stays aligned inside the arch.
- `heroSubcopy`: Short 1–2 line introduction inside the opening arch.
- `dressCode` & `copyright`: Shown on Reservations and Footer.

### B. Location, Hours & Google Map (`contact`)
Edit lines `39–69`:
- `addressLine1`, `addressLine2`, `coordinates`, `phone`, `parking`.
- `emails`: Update `reservations`, `events`, and `press` email addresses.
- `mapsUrl`: Standard Google Maps link for the `"Directions"` / `"Open in Google Maps"` buttons.
- `mapEmbedUrl`: The embedded Google Map URL displayed on the Home page’s `06 — HOURS & LOCATION` card. To change it to your address:
  1. Search your address on Google Maps → click **Share** → **Embed a map**.
  2. Copy only the `https://...` URL inside `src="..."` and paste it into `mapEmbedUrl`.
- `hours`: Short 3-line summary shown in the Footer.
- `weeklyHours`: Full 7-day table (`Monday`–`Sunday`) shown on the Home page. Use `'Closed'` to automatically style a day as dimmed/italic.
- `seatings`: Time-slot pills for reservations (e.g. `['18:00', '19:30', '21:00']`).

### C. Replacing Photos (`images`, `signatureDishes`, `menuCategories`, `spaces`)
All local images live inside **`public/images/`** and are referenced starting with `/images/...` (for example `/images/hero.webp`).

To swap an image without changing any code:
1. Drop your new image into `public/images/` (WebP is already used across the template for fast loading; JPG/PNG also work).
2. Either keep the exact same filename to overwrite, or give it a new filename and update its path in `src/data/siteConfig.js`.

**Recommended Aspect Ratios & Mood:**
| Usage | Config Field | Best Ratio | Notes |
|---|---|---|---|
| Home Hero & Dining Room | `images.hero` | `16:9` (Landscape) | Center-composed, moody warm lighting |
| Chef Story Portrait | `philosophy` / `images.chefPortrait` | `4:5` (Portrait) | Dark background |
| Story Inset Detail | `images.chefDetail` | `1:1` (Square) | Close-up food/wine detail |
| Dishes & Cocktails | `signatureDishes` / `menuCategories` | `4:5` (Portrait) | Consistent dark/moody lighting |
| Spaces & Floor Plan | `spaces[].image` | `4:3` (Landscape) | Wide architectural interior shots |

### D. Editing Menu Categories & Items (`menuCategories`)
Each category inside `menuCategories` (`starters`, `mains`, `tasting`, `cellar`) accepts:
```js
{
  name: 'Bluefin Crudo',
  price: '$26',
  description: 'White soy, pickled green strawberry, Meyer lemon oil, chive blossom.',
  tag: "Chef's Pick", // Optional: use "Chef's Pick" or "Vegetarian" to match /menu filters
  image: '/images/dish-crudo.webp', // Shown in the cursor-following hover preview
}
```
> **Tip:** Both the Home page menu preview and the `/menu` page read from this exact array automatically, and the tab counts (`05`, `05`, `02`, `06`) update on their own.

### E. Philosophy, Spaces, Press Quotes & Accolades
- **`philosophy`**: Update story headline, body text, chef quote, and chef name/title.
- **`spaces`**: Edit the 3 rooms (`number`, `name`, `capacity`, `atmosphere`, `bestFor`, `description`, `image`).
- **`pressQuotes` & `accolades`**: Update review quotes (`01 / 03` switcher) and bottom recognition labels on the warm-cream section.

---

## 4. Connecting Real Email Submissions (Zero Backend)

By default, all 4 forms on the website (**Table Reservations**, **Private Dining Inquiry**, **Contact Message**, and **Footer Newsletter**) run in **Interactive Demo Mode** so visitors can test the booking experience safely without spamming your inbox.

When you are ready to receive real customer emails, connect **Formspree** or **Web3Forms** in 60 seconds inside `src/data/siteConfig.js` (`lines 18–23`):

### Option A: Using Formspree (Recommended)
1. Create a free account at [formspree.io](https://formspree.io/) and create a new form.
2. Copy your form endpoint URL (e.g., `https://formspree.io/f/abcd1234`).
3. Update `integrations` in `src/data/siteConfig.js`:
   ```js
   integrations: {
     formProvider: 'formspree',
     formspreeEndpoint: 'https://formspree.io/f/abcd1234',
     web3formsAccessKey: '',
     subjectPrefix: '[VERRE]',
   },
   ```

### Option B: Using Web3Forms
1. Go to [web3forms.com](https://web3forms.com/), enter your restaurant email, and get your free **Access Key**.
2. Update `integrations` in `src/data/siteConfig.js`:
   ```js
   integrations: {
     formProvider: 'web3forms',
     formspreeEndpoint: '',
     web3formsAccessKey: 'your-web3forms-access-key-here',
     subjectPrefix: '[VERRE]',
   },
   ```

All 4 forms use `submitTemplateForm` in `src/utils/formSubmit.js` and will automatically email submissions with clear subject lines such as `[VERRE] Table Reservation` or `[VERRE] Private Dining Inquiry`.

---

## 5. Customizing Colors, Fonts & Special Sections

### Change Fonts
1. Pick new fonts on [fonts.google.com](https://fonts.google.com/) and replace the `<link>` tag in **`index.html`**.
2. Update `--font-serif` and `--font-sans` at the top of **`src/index.css`**.

### Change Colors
Color tokens are defined in **`src/index.css`** (`lines 6–26`):
- `--color-obsidian` (`#0B0B0C`) — Main dark background
- `--color-charcoal` (`#141416`) — Surface cards
- `--color-cream` (`#F3EFE7`) — Warm editorial contrast sections
- `--color-ivory` (`#F5F2EB`) — Light text
- `--color-stone` (`#9C968D`) — Muted secondary text
- `--color-ink` (`#161513`) — Dark text on cream surfaces
- `--color-gold` (`#C6A87C`) — Champagne gold accents

*(Note: Components also use Tailwind arbitrary color classes such as `bg-[#0B0B0C]`, `text-[#F5F2EB]`, and `text-[#C6A87C]`. If you do a full color-scheme overhaul, run a workspace search-and-replace for those hex codes across `src/`.)*

### Toggle Smooth Scroll or Intro Curtain
In `src/data/siteConfig.js` (`lines 7–10`):
```js
features: {
  enableSmoothScroll: true, // Set false to disable Lenis smooth scrolling
  enableIntroCurtain: true, // Set false to skip the opening VERRE curtain animation
},
```

### Customize the `/menu` Hero Corner Photos
The 4 tilted floating photos at the top of `/menu` are configured in `HERO_CORNER_CARDS` at the top of **`src/pages/MenuPage.jsx`** (`lines 20–53`). Swap the `src` paths there if you want different signature dishes featured in the corners.

### Customize the `/spaces` Floor Plan SVG
The interactive architectural blueprint on `/spaces` is rendered cleanly with inline SVG inside **`src/pages/SpacesPage.jsx`** (`<svg viewBox="0 0 800 500">`). You can update room dimensions, seat labels, or street name (`MERCER ST. ENTRANCE`) directly inside that SVG block.

---

## 6. Deploying Live for Free

### Option 1: Netlify (Easiest — Pre-configured)
`public/_redirects` is already included (`/* /index.html 200`) so all routes (`/menu`, `/spaces`, `/reservations`, `/contact`) work cleanly on direct page refresh.

1. Push your project to GitHub (or run `npm run build` locally to generate `dist/`).
2. On [app.netlify.com](https://app.netlify.com/):
   - **Git deploy:** Import your repository → Build command: `npm run build` → Publish directory: `dist` → Click **Deploy**.
   - **Drag & drop deploy:** Drag the `dist/` folder straight into Netlify Drop.

### Option 2: Vercel
1. Push your project to GitHub and import it at [vercel.com](https://vercel.com/).
2. Vercel auto-detects **Vite** (`npm run build`, output `dist`).
3. To ensure direct refreshes on sub-pages like `/menu` don't return a 404 on Vercel, add a `vercel.json` file in the project root:
   ```json
   {
     "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }]
   }
   ```

---

## 7. Quick Troubleshooting

- **Refreshing `/menu` or `/spaces` shows 404 after deployment:** Make sure `public/_redirects` is present for Netlify, or add `vercel.json` above for Vercel.
- **Images look blank after adding to `public/images/`:** Verify the filename matches `siteConfig.js` **exactly** (case-sensitive on Linux/Netlify servers, e.g. `Hero.webp` ≠ `hero.webp`) and starts with `/images/...`.
- **Forms show confirmation in Demo Mode, but no email arrives:** Check `src/data/siteConfig.js` → `integrations.formProvider`. It must be `'formspree'` or `'web3forms'` with a non-empty `formspreeEndpoint` or `web3formsAccessKey`.
- **Website feels sluggish during local preview:** Large uncompressed `.png` images slow down initial load. Converting photos in `public/images/` to `.webp` (under 300 KB each) makes transitions and Lighthouse scores significantly faster.
