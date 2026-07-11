# Megha — Small-Batch Coffee Roastery

A premium, fully responsive e-commerce storefront for a small-batch coffee roastery. Built with vanilla HTML, CSS, and JavaScript — no frameworks, no build step.

**[Live demo](#)** _(add your GitHub Pages link here after deploying)_

## Key Features

- **Product catalog** — 4 single-origin roasts with origin, tasting notes, and a signature "roast meter" showing light-to-dark intensity
- **Shopping cart drawer** — slide-in cart with quantity controls, remove items, and live subtotal
- **Add-to-bag feedback** — button micro-animation confirms every add
- **Checkout flow** — clears cart and shows a toast confirmation
- **Fully responsive** — clean layout from desktop down to mobile
- **Accessible** — visible keyboard focus states, semantic markup, reduced-motion support

## Design

- **Palette**: warm espresso-brown base with an amber/caramel accent
- **Typography**: Instrument Serif (display) + Inter (body) + IBM Plex Mono (data/labels)
- **Signature element**: roast-intensity meter + photo-backed product cards with a branded stamp

## Tech Stack

| Layer     | Tech                    |
|-----------|-------------------------|
| Structure | HTML5                   |
| Styling   | CSS3 (custom properties, no framework) |
| Behavior  | Vanilla JavaScript (ES6) |
| Fonts     | Google Fonts            |
| Images    | Unsplash (free license) |

## Project Structure

```
megha-coffee/
├── index.html    # Page structure and content
├── styles.css    # All styling and design tokens
├── script.js     # Product data, cart logic, UI interactions
└── README.md
```

## Run Locally

No build tools needed — just open `index.html` in a browser, or serve the folder:

```bash
# Option 1: just open it
open index.html

# Option 2: simple local server
python3 -m http.server 8000
```

## Customize

- **Products**: edit the `products` array at the top of `script.js` (name, origin, notes, roast level, price, photo URL)
- **Branding**: change the wordmark/logo in `index.html` (`.logo` section)
- **Colors**: update the CSS custom properties in `:root` at the top of `styles.css`

## Credit

Built by **Chinnadabbadi Meghana**
