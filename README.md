# Bennett's Auto Sales — Website Proposal

Modern dealership website concept for **Bennett's Auto Sales** in Downtown Rogers, AR.

Built to show the owner what a clean, professional online presence can look like — trucks first, no dated dealer template feel.

## Business details used

- **Name:** Bennett's Auto Sales
- **Address:** 218 N 2nd St, Rogers, AR 72756
- **Phone:** (479) 488-1015
- **Hours:** Mon–Sat 10am–6pm · Sunday Closed
- **Focus:** Diesel & gas pickups, 4×4 SUVs, standout used vehicles
- **Notes:** 20+ years in NWA · family-run · title service on premises

Source listing: [NWA Local Pros](https://www.nwalocalpros.com/business/bennetts-auto-sales-rogers/)

## Local preview

```bash
python3 -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173`

## Netlify

This repo is ready for Netlify:

1. [app.netlify.com](https://app.netlify.com) → Add new site → Import from GitHub
2. Select `hernandezleoncio-cyber/BennetAutoSales`
3. Publish directory: `.` (site root)
4. Deploy

Or from CLI with a Netlify auth token:

```bash
npx netlify-cli deploy --prod --dir=.
```

## Notes

- Inventory vehicles on the page are **sample demo units** for the pitch.
- Contact form is a front-end demo; wire to Formspree, Netlify Forms, or SMS on go-live.
