# Bennett's Auto Sales — Website Concept

A polished marketing site concept for **Bennett's Auto Sales** in Rogers, AR — built to show the owner what a modern dealership site could look like.

## Business details used

- **Name:** Bennett's Auto Sales
- **Address:** 218 N 2nd St, Rogers, AR 72756
- **Phone:** (479) 488-1015
- **Hours:** Mon–Sat 10am–6pm · Sunday Closed
- **Focus:** Diesel & gas pickups, 4×4 SUVs, and cool finds · 20+ years in NWA

Source listing: [NWA Local Pros](https://www.nwalocalpros.com/business/bennetts-auto-sales-rogers/)

## Local preview

```bash
python3 -m http.server 8080 --bind 127.0.0.1
```

Open [http://127.0.0.1:8080](http://127.0.0.1:8080).

## Deploy to Netlify

### Option A — Drag & drop

1. Zip (or select) this folder’s files: `index.html`, `css/`, `js/`, `images/`, `netlify.toml`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drop the folder → get a live `*.netlify.app` link to share

### Option B — Connect this GitHub repo

1. In Netlify: **Add new site → Import an existing project**
2. Choose this GitHub repository
3. Build settings: leave publish directory as `.` (root) — `netlify.toml` already configures it
4. Deploy → share the URL with the owner

### Option C — Netlify CLI

```bash
npx netlify-cli deploy --dir=. --prod
```

## SEO

The site is set up for local searches like “used trucks Rogers AR”:

- Title, meta description, Open Graph, and Twitter cards
- `AutoDealer` + `FAQPage` JSON-LD with NAP, hours, and geo
- `robots.txt` and `sitemap.xml`
- On-page headings, FAQ, and name/address/phone in the footer

After the live domain is known (Netlify URL or a custom domain):

1. Put the full `https://…` address in `sitemap.xml` (`<loc>`) and in `robots.txt` (`Sitemap:`)
2. Submit the sitemap in [Google Search Console](https://search.google.com/search-console)
3. Claim or update the Google Business Profile so the name, address, phone, and hours match this site
4. Replace sample inventory with real vehicles, photos, and prices

On-page ranking still depends on a live URL, matching listings, and real inventory.

## Notes for the pitch

- Inventory vehicles are **sample placeholders** (clearly labeled) — swap for real lot photos/pricing next.
- The “Why Bennett's” section uses a photo of their actual Rogers lot.
- Footer marks this as a concept preview so the owner knows it’s a proposal.
