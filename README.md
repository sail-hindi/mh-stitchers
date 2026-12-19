# MH Stitchers website

Single-page static website. Plain HTML, CSS and JavaScript, with no build step, backend or database.

| File | Purpose |
|---|---|
| `index.html` | All page content, SEO tags and structured data |
| `css/style.css` | Design (colours are at the top) |
| `js/main.js` | Mobile menu and photo viewer |
| `404.html` | "Page not found" page |
| `robots.txt`, `sitemap.xml`, `favicon.ico` | Search engine files and browser icon |
| `images/` | Optimised WebP photos used by the site |
| `samples/` | Three design samples for the client to choose from. Delete after a design is chosen |
| `originals/` | Untouched source photos. Not published (see `.gitignore`) |

To preview, open `index.html` in a browser.

## Pending before launch

Search the code for `TBD` to find each place.

1. **Allow Google:** the site is a client preview, hidden from search engines. Remove the `noindex` line in `index.html` at the real launch.
   If it moves to its own domain, also replace `https://sail-hindi.github.io/mh-stitchers/` in `index.html`, `404.html`, `robots.txt` and `sitemap.xml`.
2. **Shop-front photo:** save as `images/shop-front.webp` (1600 x 1000) and `images/shop-front-800.webp` (800 x 500). Then uncomment the hero image and its preload line in `index.html`, and use it for `og:image`, `twitter:image` and the JSON-LD `image`.
3. **Client approval** of the preview.

## Pending, can follow after launch

- The shop's own Google Maps pin: directions currently go to the landmark, Mian Medical Store (F424+PGW). With the pin, add the map embed and `geo` in the JSON-LD.
- Own domain: the site starts on the free GitHub address. When a domain is bought, replace the address everywhere again.
- Coat-pant and waistcoat stitching: FAQ entry is commented out.
- Usual stitching time: the FAQ currently says the date is agreed with each order.
- Google review link: the Reviews section is commented out. Add the profile link as `sameAs` too.
- Straight photo of the shop board, to match the logo.
- Full-quality kurta photos. Current ones are 462 to 851 pixels wide.
- Interior photos.

## About the gallery photos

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
