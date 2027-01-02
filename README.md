# HVAC Near me | One Iqbal Block Branch, Bahria Town Lahore

This is the **current, authoritative website architecture** (2027-01-02).

## Business model
- **One real physical shop** in **Iqbal Block, Sector E, Bahria Town Lahore, Pakistan**.
- Sector and block pages are **service-area information**, not separate branches.
- The old 49-shop / eight-sector-shop plan is cancelled. Never create fictional storefronts or Google Maps pins.
- One eligible Google Business Profile for the actual Iqbal Block location; exact public business details must be confirmed.
- Service requests for other Bahria Town areas are coordinated from this one branch, subject to availability.

## Source page architecture
- `/`: Homepage V16, approved and locked.
- `/services/`: Services Overview V3, approved and locked; 9 category detail pages under it.
- `/services/ac-repair/`: approved and locked AC Repair V1.
- `/branches/`: one-branch overview.
- `/branches/iqbal-block/`: **the only physical branch landing page**, pending verified details.
- `/locations/lahore/bahria-town/`: service-area hub; Sector A-H and block coverage drafts.
- `/solutions/`: Residential, Commercial, Maintenance.
- `/blog/`: 12 helpful articles.
- Company pages: About, Contact, How It Works, Our Work, FAQs, Privacy, Terms, Service Pricing.
- `/explore/`: complete active website directory.

**Current repository:** 109 HTML files, of which 101 are active pages and 8 are legacy noindex sector-shop redirects. The 101 include 3 locked design sources and 98 content drafts. All 8 old `/branches/sector-*/` routes link to the single Iqbal Block branch.

## Deployment
The repository is public. GitHub Pages preview deployment uses `.github/workflows/deploy-github-pages.yml`, with `scripts/build-github-pages.mjs` adjusting links for the repository path. Pages is only live once the publishing workflow completes successfully. Preview pages use `noindex` deliberately.

Preview URL (only after deployment succeeds): https://osamaghaffar-the-specialist.github.io/hvac-near-me-website/

GitHub Pages Settings: https://github.com/osamaghaffar-the-specialist/hvac-near-me-website/settings/pages

## SEO and quality gate
The source page hierarchy is frozen, **not** the unique local content. Drafts must remain noindex until each is genuinely useful, geographically accurate, original and internally linked. A verified branch address, real phone and WhatsApp, and completed conversion tracking are required before production release. No fabricated sector-specific shops, map coordinates or reviews.

## Primary source of truth
- `docs/FINAL_SITE_ARCHITECTURE_ONE_BRANCH_2027-01-02.md`
- `data/business-and-coverage.json`
- `docs/ALL_PAGE_URLS.csv`
- `docs/DESIGN_SYSTEM.md`

Historical plans referring to 8 or 49 physical shops are **superseded**. Do not use those historical notes as website content.


## Technician Photo Integration (2027-01-02)
The owner supplied five branded technician and HVAC equipment photographs. They have been optimized as WebP images in `assets/fieldwork/`.

| Placement | Photos |
|---|---|
| Homepage, Fieldwork Section | `ac-outdoor-unit-service-team.webp` |
| AC Repair Page | `ac-installation-technician-01.webp`, `ac-outdoor-unit-repair-technician.webp` |
| Geyser & Water Heating Page | `geyser-repair-technician-01.webp`, `geyser-maintenance-technician-02.webp` |
| Our Work Gallery | All five fieldwork photos |

All photos have descriptive alt text, explicit dimensions, lazy loading and blue/white card styling. The previously approved homepage and AC Repair layouts retain their existing components and visual system, with new photo sections appended. Their current live source hashes now differ from historical locked *originals* due to these requested additions; original archived sources are retained.

**Publishing controls:** Photo consent and permission for public display should be confirmed before advertising. The gallery does not represent photographs as independently verified completed jobs, customer testimonials or specific customer locations. Photos are of fieldwork settings, not of the Iqbal Block shop premises.

**Not yet ready for customer lead intake:** The sole Iqbal Block branch still needs the verified exact public address, map pin, opening hours and official business WhatsApp/phone. No false number or Maps pin has been inserted. Preview pages remain noindex. GitHub Pages activation remains a repository-owner setting; if the deploy workflow fails at `Configure GitHub Pages`, manually enable Pages → GitHub Actions in repository Settings.

**Latest automated audit:** 109 HTML files, 101 active page paths, 8 retired sector-storefront redirects, 109 preview noindex tags, zero missing internal link/asset targets in the GitHub Pages build.

## Official Customer WhatsApp (2027-01-02)
Official number confirmed by owner: **0332 4218325**. International click-to-chat: **https://wa.me/923324218325**. Sending a prefilled message requires the visitor to tap Send inside WhatsApp, and an appointment is not confirmed until the team replies. Exact branch street address and customer-facing hours are pending.

## One Shared Header Across The Entire Website (2027-01-02)
Every active GitHub Pages landing page receives the same approved Cobalt Luxe floating-glass header, including logo, six-page pill navigation with the correct active state, bare WhatsApp icon, Contact / Booking CTA, and responsive mobile dropdown. The shared header is centrally generated by `scripts/shared-site-header.mjs` and injected into the published HTML through `scripts/build-github-pages.mjs`. The older HTML source files may still contain their historical headers, but those are replaced in the published GitHub Pages build. **For future pages, edit the single shared header module instead of copying/pasting header CSS to individual pages.** The approved homepage and service content sections are preserved. GitHub Actions runs `scripts/check-header-uniformity.mjs` to enforce the same header on all 101 active pages, and navigation/WhatsApp checks run separately.
