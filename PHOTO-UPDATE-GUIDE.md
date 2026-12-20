# ABHI PACKAGING — Product Photo Update

## Photos currently included
`public/images/` contains the ABHI PACKAGING logo (`logo-cropped.png`), product photographs (`bopp-selfseal-*.jpg`, `bopp-brand-*.jpg`), and two crops from the ABHI PACKAGING business card. The business-card crops have limited source resolution:

- `bopp-material-sample.jpg`
- `bopp-bags-sample.jpg`

## Replace them with original photos
When clear company product photos are available:

1. Keep a backup copy of the two current JPG files.
2. Copy your original product photographs into `public/images/`.
3. Rename the replacement files to the exact filenames above, or update the image paths in `src/App.jsx`.
4. Save the files and refresh the website in the browser.

Recommended photo quality:
- Use original camera/mobile photos, preferably 1200 pixels wide or larger.
- Photograph the complete bag or product bundle in good light.
- Use a plain, clean background where possible.
- Send separate photos for each real product variety that the business confirms.
- Avoid screenshots, WhatsApp-compressed copies, filters, and text overlays where possible.

## Product information still to confirm
The current website lists only **BOPP Bags**, because no confirmed product-variety names or specifications have been supplied yet. Before adding separate product cards, confirm the exact variety names and any details that customers may see (for example, size, thickness, printing, or usage only if those are genuinely offered).

Do not add prices, certifications, production capacity, delivery promises, or customisation claims unless ABHI PACKAGING confirms them.

## Logo
The current header uses a text-and-icon brand mark. If the company has an original logo file, add a transparent PNG or SVG version and update the brand area in `src/App.jsx`.


## Homepage hero visuals
The homepage hero (`src/HeroBento.jsx`) uses product photographs from `public/images/` (`bopp-selfseal-neon.jpg` and `bopp-selfseal-flatlay.jpg`). When approved original product photographs are available, replace those files (keeping the same filenames) or update the image paths in `src/HeroBento.jsx`.
