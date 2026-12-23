# MH Stitchers website

Single-page static website. Plain HTML, CSS and JavaScript, with no build step, backend or database.

The site is in English. The FAQ is in Urdu and English: both are in `index.html`, Urdu is shown first, and the buttons above the questions switch language (`js/main.js`). The hero has one Urdu line and the WhatsApp message is in Urdu.

| File | Purpose |
|---|---|
| `index.html` | All page content, SEO tags and structured data |
| `css/style.css` | Design (colours are at the top) |
| `js/main.js` | Mobile menu and photo viewer |
| `404.html` | "Page not found" page |
| `robots.txt`, `sitemap.xml`, `favicon.ico` | Search engine files and browser icon |
| `images/` | Optimised WebP photos used by the site |
| `originals/` | Untouched source photos. Not published (see `.gitignore`) |

To preview, open `index.html` in a browser.

## Pending before launch

Search the code for `TBD` to find each place.

1. **Allow Google:** the site is a client preview, hidden from search engines. Remove the `noindex` line in `index.html` at the real launch.
   If it moves to its own domain, also replace `https://sail-hindi.github.io/mh-stitchers/` in `index.html`, `404.html`, `robots.txt` and `sitemap.xml`.
2. **Client approval** of the preview. The client chose design 3, "Rangeen" (maroon and marigold, kurtas on a clothes rail).

## Pending, can follow after launch

- Map embed and `geo`: Get Directions now opens the shop's own Google Maps listing (cid 11819327274977061400). Still to add: the map embed, and `geo` (the shop's coordinates) in the JSON-LD.
- Own domain: the site starts on the free GitHub address. When a domain is bought, replace the address everywhere again.
- Google review link: the Reviews section is commented out. Add the profile link as `sameAs` too.
- Straight photo of the shop board, to match the logo.
- Full-quality kurta photos. Current ones are 462 to 851 pixels wide.
- Interior photos.

## About the gallery photos

The shop-front photo is portrait and 592 pixels wide, so it is used in the About section; a wide photo would be needed for a full-width background.

The kurta photos were placed on a plain background, removing the workshop, hands and arms. The garments were not redrawn. The collar labels on the navy and light blue kurtas are blurred because their printed text or number did not read correctly.

## Publishing on GitHub Pages

1. Create a public GitHub repository and upload everything except `originals/`.
2. In the repository, open **Settings > Pages**.
3. Choose **Deploy from a branch**, then `main` and `/ (root)`, and save.
4. After a few minutes GitHub shows the website address. Use it in the files listed in item 1 above.
5. Add the site to Google Search Console and submit `sitemap.xml`.

On an address like `username.github.io/repository/`, search engines ignore `robots.txt` because it is not at the root of the domain. The site can still be indexed. A custom domain or a repository named `username.github.io` avoids this.

## Costs

- GitHub Pages: free for public repositories.
- Google Fonts: free. This is the only third-party service the page loads.
- Custom domain: optional, paid yearly.
