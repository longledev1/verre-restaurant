# VERRE — Luxury Restaurant & Wine Bar Website Template

An editorial, dark-mode fine-dining website template built with **React 19**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lenis** smooth scroll.

## Features
- **6 Complete Pages:** Home (Arch Curtain Hero, 3-Pillar Spaces Gallery, Cursor-Following Menu Preview, Shared-Backdrop Hours & Location), Full Menu, Spaces & Private Dining (with Interactive Architectural SVG Floor Plan), Reservations, Contact, and Custom 404.
- **Single-File Rebranding:** Edit `src/data/siteConfig.js` to update brand name, hours, menu items, spaces, quotes, and images in minutes.
- **Zero-Backend Email Ready:** All 4 forms (Reservations, Private Dining, Contact, Newsletter) work out of the box with **Formspree** or **Web3Forms** via `siteConfig.integrations`, and automatically run in Interactive Demo Mode when keys are left blank.
- **Editorial Motion:** Scroll-expanding Arch Curtain Hero, parallax photography, smooth Lenis scrolling, cursor-following dish previews, and staggered section reveals.
- **100% Commercial-Safe:** MIT-licensed libraries and Google Fonts (`Cormorant Garamond` + `DM Sans`).

## Quick Start (5 Minutes)

```bash
# 1. Install dependencies
npm install

# 2. Start local development server
npm run dev

# 3. Build for production
npm run build
```

## Customization Guide

1. **Content, Menu, & Images:** Open `src/data/siteConfig.js` and edit `brand`, `contact`, `images`, `menuCategories`, `spaces`, and `pressQuotes`.
2. **Connect Live Email Submissions (Optional):**
   Open `src/data/siteConfig.js` and update `integrations`:
   - **Formspree:** Set `formProvider: 'formspree'` and paste your form endpoint URL into `formspreeEndpoint` (e.g. `https://formspree.io/f/your-id`).
   - **Web3Forms:** Set `formProvider: 'web3forms'` and paste your access key into `web3formsAccessKey`.
   - Leave `formProvider: 'demo'` to keep Interactive Demo Mode enabled without sending emails.
3. **Colors & Fonts:** Open `src/index.css` and update the CSS variables (`--bg-obsidian`, `--bg-cream`, `--accent-gold`, etc.).
4. **Toggle Features:** Set `enableSmoothScroll` or `enableIntroCurtain` to `false` inside `siteConfig.features` if preferred.
5. **Deploy:** Push to GitHub and deploy free on **Netlify** or **Vercel** (build command: `npm run build`, output directory: `dist`). Note: `public/_redirects` is already included for SPA routing on Netlify.
