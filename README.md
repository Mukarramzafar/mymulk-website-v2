# MYMULK Real Estate Company website

A mobile-first static website for MYMULK Real Estate Company in Lahore, Pakistan. Built with HTML5, CSS3 and vanilla JavaScript; no build step, framework or paid service is required. It can be hosted on Cloudflare Pages or any static web host.

## Pages

- `index.html` — homepage, project highlights, property categories and calls to action
- `about.html` — about MYMULK and its buyer-first approach
- `projects/chahar-bagh-enclave.html` — RUDA Chahar Bagh Enclave overview
- `projects/bismillah-garden.html` — Bismillah Garden overview
- `listings.html` — illustrative property categories with client-side filters
- `enquiry.html` — buyer enquiry form that creates a WhatsApp draft
- `contact.html` — contact and privacy information

Shared styles and behaviour are in `styles.css` and `script.js`. Small assets are in `assets/`.

## Run locally

Open `index.html` in a browser, or serve this directory with any static file server. No dependencies or compilation are needed. Check nested project pages as well as root pages when testing relative links.

## Enquiry behaviour and privacy

The enquiry form does not submit to a server and does not store, publish or retain customer data. After browser-side required-field validation, it opens a prefilled WhatsApp message to MYMULK at **+92 318 4090694**. The visitor reviews the draft and chooses whether to send it. This requires a compatible browser/device and WhatsApp access. There is no CRM integration, lead database, email delivery or form analytics; those require a separately designed, privacy-reviewed backend.

## Property information

Prices, plot sizes, inventory, approvals/NOCs, possession, development status, documentation, facilities and exact access/location details are not asserted as verified. Buyers are prompted to request current information and independently verify documents with relevant authorities and qualified professionals. Listing categories and images are illustrative, not confirmed inventory or offers for sale.

## Images and brand mark

Property photos are illustrative remote Unsplash images referenced in `styles.css`; they require an internet connection and should be replaced with MYMULK-approved, locally hosted project/property images before production if available. The uploaded official logo was not accessible as a repository file during this implementation. The site therefore uses a plain MYMULK text wordmark rather than drawing a substitute. See `assets/README.md` for where to add the supplied logo.

## SEO and accessibility

Pages include titles, descriptions, semantic landmarks, responsive viewport settings, skip links, labels, keyboard-operable controls and reduced-motion handling. Before production, add the final canonical site URL, Open Graph image, verified business contact details, and a sitemap/robots file if the domain and indexing plan are known.

## Deploy later to Cloudflare Pages (not deployed)

1. In Cloudflare, go to **Workers & Pages → Create application → Pages → Connect to Git**.
2. Select `Mukarramzafar/mymulk-website-v2` and branch `main`.
3. Choose **None** as the framework preset.
4. Leave the build command empty and set the build output directory to `/` (repository root).
5. Deploy when you are ready. No Cloudflare deployment was performed as part of this repository change.

## Future expansion

The static page structure is intentionally simple and can later be connected to a privacy-reviewed CRM, inventory API, agent dashboard, AI sales assistant or lead follow-up system. No backend integration or customer data storage is included now.
