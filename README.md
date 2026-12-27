# HVAC Near me | Bahria Town Lahore
Mobile-first HVAC service website, with nine service families, sector and block location hierarchy, physical shop directory, useful guides, and WhatsApp-first enquiry forms.

## Site Structure
- `/`: **Homepage V16 (approved and locked visual design)**. It is the root landing page; only footer links were connected to the multi-page website. The exact unmodified original is preserved at `archive/homepage-v16-original-locked.html`.
- `/services/`: **Services Overview V3 (approved and locked)**, unchanged.
- `/services/ac-repair/`: **AC Repair V1 (approved)**, restored to this repository with verified SHA-256 `17d2d678019be241d1a3b48b429fdee86c682e29310706effbb58e85662b0f63`.
- **104 new draft pages**: service families, Bahria Town location hubs, sector and block pages, branch profiles, named communities, residential/commercial solutions, guides and business information.
- `/explore/`: Browse all planned URLs from one place.

## Draft Publication Protection
All newly generated pages use `<meta name="robots" content="noindex, follow">` until the owner provides real local details and approves the content. The current `robots.txt` allows crawling so that search engines can actually see a `noindex` tag if the draft site is accidentally deployed. Do not submit draft URLs to Google Search Console.

The owner reports physical shops in Sectors A through H; **exact shop addresses, hours, phones, GBP listings, staff and customer evidence are not yet verified**. We do not invent local business details.

## Assets
`assets/3d/` contains the custom blue 3D icons; `assets/brand/` contains the original brand logo and WhatsApp artwork. Cobalt Luxe blue cards and Airglass Orbit styling follow the approved V16 design direction.

## Website Navigation
Homepage is the main root page. Footer links lead to Services, Solutions, Bahria Town, Guides, FAQs and the All Pages directory. Each draft page links to related services and location hubs.

## Before Launch
1. GitHub Pages preview uses the included free `github.io` URL and does not require buying a domain. Enable Pages under Settings > Pages > Source: GitHub Actions, then confirm the workflow succeeds. Configure a real business WhatsApp number before accepting live booking requests.
2. Supply each actual sector shop's full street address, public hours, telephone number, storefront photos and coverage details.
3. Add original local information to each sector/block page; consolidate near-duplicates.
4. Verify eligibility and accuracy of individual Google Business Profiles.
5. Approve which pages are indexable, remove `noindex` only from those pages, and validate canonical URLs.
6. Run `SITE_URL=https://YOUR-REAL-DOMAIN.com node scripts/build-sitemap.mjs`, which creates a sitemap containing **only pages without noindex**.
7. Deploy the website to a public host, verify real URLs and mobile navigation, add the sitemap to Search Console, and track Search / Maps / AI-discovery performance.

The repository files alone are source storage, **not a live public website until GitHub Pages is enabled and deployment succeeds**. The preview deployment intentionally uses `noindex`, and high Google rankings or AI recommendations are not guaranteed.

## Documents
- `docs/ALL_PAGE_URLS.csv`
- `docs/INDEXING_AND_BRANCH_VERIFICATION.md`
- `data/sector-shop-details.template.json`
- `scripts/build-sitemap.mjs`

## GitHub Pages Preview Hosting (No Domain Needed)
- Workflow: `.github/workflows/deploy-github-pages.yml`. The artifact builder adjusts root-relative URLs for the `/hvac-near-me-website/` GitHub Pages path without editing locked HTML source files.
- Expected preview URL **after successful publishing**: `https://osamaghaffar-the-specialist.github.io/hvac-near-me-website/`.
- GitHub Pages is currently not enabled in repository settings. First workflow build passed, but publishing stopped at `Configure GitHub Pages` (Not Found).
- The current repository is private. GitHub Free requires public repositories for Pages; eligible paid GitHub plans can host from private source repositories. Review repository files before changing visibility.
- For audit findings and launch checklist, see `docs/GITHUB_PAGES_AND_SEO_AUDIT_2026-12-27.md`.
