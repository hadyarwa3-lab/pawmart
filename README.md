# PawMart — Pet Supplies Store (Portfolio Demo)

A fictional, fully frontend pet-store website: product catalog, search/filter/sort, product details, and a localStorage-backed shopping cart. All data is demo data.

## Structure
```
pawmart/
├── index.html      # page markup
├── css/styles.css  # design system, layout, responsive rules
├── js/app.js       # product data, SVG product art, catalog, cart, UI logic
└── README.md
```

## Run locally
No build step or dependencies. Either open `index.html` in a browser, or serve it:
```
npx serve .          # or: python3 -m http.server 8000
```

## Deploy free
**Netlify:** go to app.netlify.com/drop and drag the project folder in — or connect a Git repo (no build command; publish directory `.`).
**Vercel:** `npx vercel` in the folder (framework: Other, no build command), or import the Git repo.

## Tech
HTML5, CSS3 (custom properties, grid, flexbox, media queries), vanilla JavaScript (ES6, event delegation, IntersectionObserver, localStorage). Fonts: Fraunces + Inter via Google Fonts (free, no key). Product images are original inline SVG illustrations — no external assets or licences.

## Customising
- Edit the `P` array (products) and `CATS` in `js/app.js`.
- To use real photos, add an `img` URL to a product and update `card()` / `openModal()` to render `<img>` instead of `art()`.
- Colours live in `:root` in `css/styles.css`.
