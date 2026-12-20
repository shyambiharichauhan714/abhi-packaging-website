# ABHI PACKAGING Website

A responsive React + Vite business website for ABHI PACKAGING, a BOPP bags manufacturer in Vasai (East), Palghar, Maharashtra.

## Requirements
- Node.js 18+ (Node.js 20 LTS or newer recommended)
- npm

## Run locally (Windows CMD / PowerShell)
1. Open the `abhi-packaging-website` folder in VS Code.
2. In VS Code, choose **Terminal → New Terminal**.
3. Run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (`http://localhost:3000`).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server on port 3000 |
| `npm run build` | Create the production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project structure
- `index.html` — HTML entry point
- `src/main.jsx` — React entry point
- `src/App.jsx` — pages, sections, hash routing and enquiry form
- `src/*Visual.jsx`, `src/HeroBento.jsx`, `src/BagShowcase.jsx` — hero visuals
- `src/style.css` — all website styles
- `public/images/` — logo and product photographs
- `vite.config.js` — Vite configuration
- `vercel.json` — Vercel build and routing configuration

## Website content
- Home, About Us, Products, Services, Resources, Contact and Get a Quote pages
- Product, packaging application, manufacturing, business enquiry, bulk requirement, guide, checklist and FAQ pages
- Phone and WhatsApp contact links
- Enquiry form that prepares a WhatsApp message (the visitor must press Send in WhatsApp)

## Deploying to Vercel
1. Push this folder to a Git repository (or import it directly in Vercel).
2. In Vercel, choose the **Vite** framework preset.
3. Confirm these settings (also listed in `vercel.json`):
   - Install Command: `npm install`
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. No environment variables are required. The phone number and WhatsApp number are public contact details in `src/App.jsx`.
5. Deploy. The site uses hash-based routes (`#/about`, `#/contact`, etc.), so no server-side routing configuration is required; `vercel.json` also includes a safe fallback to `index.html` for non-asset paths.

## Enquiry form limitation
The enquiry form opens WhatsApp with the visitor's entered details. It does not store enquiries in a database or send them automatically; the visitor must press Send in WhatsApp.

For photo replacement instructions, see `PHOTO-UPDATE-GUIDE.md`.
