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
