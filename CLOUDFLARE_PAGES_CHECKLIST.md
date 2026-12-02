# Cloudflare Pages staging deployment checklist

**Status: preparation only — no Cloudflare project was created or changed, and no deployment was performed.**

This repository is a plain static HTML/CSS/JavaScript site at the repository root. It has no package manifest, framework build, or generated output directory. Preserve the existing live website and its Cloudflare configuration.

## Before creating or changing any Cloudflare configuration

- [ ] Confirm the authorized staging hostname and whether staging should be publicly reachable. Do not assume a `*.pages.dev` name or custom domain.
- [ ] Confirm the Cloudflare account/project owner and obtain approval to create a separate staging Pages project. Do not repoint or edit the live production project/domain.
- [ ] Decide whether staging is password/access protected at the edge. `robots.txt` and HTML `noindex` are crawler directives, **not access controls**; they do not prevent public access or guarantee confidentiality.
- [ ] Confirm the production canonical domain separately. The sitemap in this branch intentionally uses `REPLACE-WITH-STAGING-HOST` because no confirmed hostname is recorded in the repository.

## Pages Git integration settings (when explicitly authorized)

- [ ] Connect `Mukarramzafar/mymulk-website-v2` to a **separate staging Pages project**, not the existing live project.
- [ ] Configure the Git integration for preview deployments from `staging-preparation`; keep the production branch/domain and its configuration unchanged. Verify the dashboard’s production/preview branch behavior before saving.
- [ ] Framework preset: **None** / static HTML.
- [ ] Build command: leave empty (there is no build step).
- [ ] Build output directory: repository root (`/` in the Pages UI, or `.` where the interface expects a relative path). Ensure the deployed output contains `index.html`, `404.html`, `robots.txt`, and `sitemap.xml` at its root.
- [ ] Do not add environment variables or secrets; the current static site has no build-time environment configuration.
- [ ] Do not bind a production custom domain to the staging project. Attach only the approved staging hostname after validation and authorization.

## Preview validation before approval

- [ ] Confirm the preview deployment commit is from `staging-preparation` and is not the live site.
- [ ] Test `/`, `/about.html`, `/projects/chahar-bagh-enclave.html`, `/projects/bismillah-garden.html`, `/listings.html`, `/enquiry.html`, and `/contact.html`.
- [ ] Request a nonexistent path and verify the custom `/404.html` content is returned with HTTP 404 (not a homepage rewrite).
- [ ] Verify `robots.txt` is served at `/robots.txt` and disallows crawling on staging. Remember this is not authentication.
- [ ] Replace the sitemap placeholder with the confirmed staging origin, check every listed URL, and validate the XML before publishing it. Do not submit a staging sitemap to search engines.
- [ ] Exercise the mobile navigation, listing filters, enquiry validation/WhatsApp draft, keyboard navigation, and external asset loading on desktop and mobile browsers.
- [ ] Keep a record of the preview URL, deployed commit, test results, reviewer, and approval before any later production decision.

## Production release is a separate, unapproved step

- [ ] Obtain explicit release approval and confirm the production hostname/canonical URL.
- [ ] Review indexing policy. Replace the staging `Disallow: /` policy with an intentional production robots policy and update sitemap locations to the confirmed canonical production origin before a production release.
- [ ] Re-run route, 404, metadata, form, accessibility, responsive, and link checks against the production candidate.
- [ ] Any production deployment or changes to the existing live website require separate authorization; none are included in this preparation.
