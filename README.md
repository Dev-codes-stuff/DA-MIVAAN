# Da'Mivaan (दा'मिवान) demo website

Static, no build step. Open `index.html` in a browser, or deploy the folder to Netlify, Vercel, GitHub Pages or any static host.

## Structure
- `index.html`: markup, SEO meta, Restaurant JSON-LD
- `css/styles.css`: design system (CSS variables at the top), responsive, reduced-motion safe
- `js/main.js`: menu data and filters, open/closed status, popular times, review slider, form validation
- `assets/favicon.svg`

## Easy edits
- Menu items and prices: `MENU` array at the top of `js/main.js` (prices are illustrative)
- Opening hours: the `11 * 60` and `23 * 60 + 30` values in `js/main.js` (opening time is an assumption)
- Colours: `:root` variables in `css/styles.css`
- Real photos: add images to `assets/` and swap the hero plate for an `<img>`

## Before going live
- Replace the demo reservation form with a real backend (Formspree, Google Forms, WhatsApp link, or the restaurant's booking system)
- Replace paraphrased reviews with licensed content or an official reviews widget
- Get the restaurant's permission, since this is an unofficial concept
