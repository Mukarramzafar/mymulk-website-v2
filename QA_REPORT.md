# MYMULK website — second-stage QA report

**Audit date:** 2026-12-02  
**Scope:** Repository source at the audit baseline (`654256f244ad85507064c502443184393aa938aa`) plus the changes in the following QA commit.  
**Deployment:** Not performed.

## Summary

Source-level review covered all seven HTML pages, shared CSS and JavaScript. One confirmed issue was found and corrected: initialization of WhatsApp links discarded authored project-specific `text` parameters. The mobile navigation breakpoint was also widened to avoid leaving the full desktop navigation active on narrow tablet widths, and Escape now closes the mobile menu and restores focus. A text-only logo placeholder now takes the place of the improvised “M” badge; it is not the official MYMULK logo.

This environment provides repository read/write tools but no shell, browser, HTML/CSS validator, JavaScript runtime, or device emulator. Accordingly, the checks below distinguish source inspection from tests that require execution. No browser or network test is claimed.

## Passed — source inspection

- **Seven pages inventoried:** `index.html`, `about.html`, `projects/chahar-bagh-enclave.html`, `projects/bismillah-garden.html`, `listings.html`, `enquiry.html`, and `contact.html`.
- **Internal links:** Reviewed navigation, footer, breadcrumbs, project-card, search, listing, contact and enquiry destinations against repository paths. All referenced local HTML pages exist in the repository. Root-relative assumptions were avoided for nested project pages; their shared CSS, JS and favicon references use `../` paths.
- **Business WhatsApp destination:** Source number is `923184090694`, equivalent to the supplied local number `0318 4090 694` with Pakistan country code `+92` (without the leading local zero). Contact text includes `+92 318 4090694` / `0318 4090694`.
- **Unverified project information:** Project pages explicitly label location, categories, price, availability, approvals/NOC, amenities, development and possession details as unverified or requiring confirmation. Listings state that categories and photos are illustrative, not confirmed inventory.
- **SEO source checks:** Each of the seven pages has a unique non-empty `<title>`, a non-empty meta description, English document language and a viewport meta tag. The homepage additionally includes Open Graph title, description and type.
- **Accessibility source checks:** All pages include a skip link, primary navigation landmark and main landmark. The menu button has an accessible label, `aria-expanded` and `aria-controls`. Form fields have associated labels; the enquiry status region uses `role="status"` and `aria-live`. Reduced-motion CSS is present. Escape closes the mobile nav and returns focus to the toggle.
- **Logo treatment:** The former stylized letter badge is visually replaced by a neutral dashed `LOGO` placeholder. This is not presented as the official logo.
- **Responsive source checks:** Shared styles define desktop, tablet and narrow-screen layouts. Mobile navigation and single-column forms/cards apply through a 760px breakpoint; the 850px breakpoint adjusts intermediate layouts.
- **JavaScript source review:** The script is syntactically balanced by inspection. Required-field browser validation precedes enquiry generation; form values are URL-encoded into a WhatsApp `text` parameter, and no server submission or local persistence is coded. Listings use client-side filter attributes that match the rendered categories.

## Fixed during this audit

1. WhatsApp link normalization now changes/normalizes the destination path while preserving query parameters such as the project-specific prefilled `text` prompt. Previously the script replaced the entire `href`, silently removing those prompts.
2. The mobile navigation breakpoint moved from 640px to 760px so narrow tablet widths use the collapsible menu rather than risking a cramped desktop nav.
3. Escape key support and focus restoration were added to mobile navigation.
4. The invented-looking “M” icon was replaced by a neutral logo placeholder treatment while awaiting the official supplied image.

## Failed checks

- **None remaining from source checks.** The custom WhatsApp-message loss was a failed pre-fix source check and is addressed above. Runtime confirmation is still untested below.

## Untested / limitations

- **HTML parser/validator:** Not executed; no validation runtime is available in this repository session.
- **CSS parser/linter:** Not executed. Breakpoint/layout rules were reviewed in source, not rendered.
- **JavaScript runtime test:** Not executed in a browser or Node runtime. Popup behavior, form submission, focus behavior and filters still need an execution test.
- **Responsive visual testing:** No actual 320px, 375px, 768px or desktop viewport/device emulation was available. Responsive behavior is source-reviewed only.
- **Link/image HTTP checks:** External Unsplash photos, Google Fonts and WhatsApp endpoints were not requested over the network. Their current availability and image loading are unverified. Local page targets were checked against the repository inventory.
- **Screen reader / contrast audit:** Not run with assistive technology or a contrast analyzer.
- **Form delivery:** The form only builds a WhatsApp draft; a person must review and send it. It has no CRM, database, email fallback or delivery confirmation. Popup blockers, WhatsApp availability and client connectivity may prevent opening/sending.
- **Official logo:** The uploaded logo is not present as a repository file in the accessible repository contents. Replace the neutral placeholder with the supplied official asset before production; do not treat the placeholder as a final logo.
- **Project photography and project facts:** Current photos are illustrative remote images. Replace them with authorized, real project imagery and publish only verified information. No project approval, price, facility, possession or development claim is verified by this audit.
- **SEO production metadata:** Canonical URLs, sitemap, robots policy and social preview image remain to be configured once a final domain and content are available.

## Recommended pre-deployment gate

Run an HTML validator and JavaScript syntax check; serve the site locally and test all seven routes at mobile/tablet/desktop widths; submit a sample enquiry and confirm the WhatsApp draft preserves names, punctuation and project-specific text; inspect all external and local images; and perform keyboard, screen-reader and contrast checks. Obtain and install the official logo and approved project photos before public launch. No Cloudflare deployment was initiated by this audit.
