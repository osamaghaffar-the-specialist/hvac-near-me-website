> **HISTORICAL DOCUMENT, SUPERSEDED ON 2027-01-02.** HVAC Near me now has exactly ONE planned physical location, in Iqbal Block, Sector E, Bahria Town Lahore. References below to 8/49 shops, old inventories, and earlier deployment statuses are not current. Use [`FINAL_SITE_ARCHITECTURE_ONE_BRANCH_2027-01-02.md`](FINAL_SITE_ARCHITECTURE_ONE_BRANCH_2027-01-02.md) and the current `README.md` instead.

# HVAC Near me | GitHub Preview & Sitewide SEO Audit
Audit date: 2026-12-27
Scope: 108 HTML pages in the website's current publishing package (107 planned pages plus the /explore/ directory). Based on the source package, the connected GitHub repository, and the GitHub Actions build log.

## Source integrity and deployment
- Homepage V16 and Services Overview V3 approved source pages remain unchanged by the GitHub Pages builder.
- Approved AC Repair V1 has been restored at `services/ac-repair/index.html`; verified source SHA-256: `17d2d678019be241d1a3b48b429fdee86c682e29310706effbb58e85662b0f63`.
- Static GitHub Pages build succeeds for 108 HTML files; it rewrites project-root links in the artifact only to fit the `/hvac-near-me-website/` path.
- Preview build adds robots `noindex` to the three original approved pages. The other 105 drafts already have `noindex`. This avoids premature indexing before business verification.
- **GitHub Pages has not been activated in repository Settings yet**. The first deploy workflow failed at the `Configure GitHub Pages` step with `Get Pages site failed / Not Found`; HTML compilation itself passed.
- Current repository visibility is **private**. GitHub Free requires a public repository for Pages; paid eligible GitHub tiers can publish Pages from private repositories. Do not assume publication until a successful Pages deployment.

## On-page findings
| Check | Finding | Next action |
|---|---|---|
| HTML pages | 108 | Validate all public URLs after Pages activation |
| Page titles | 108/108 present, no repeated exact titles | Review search intent and length before indexing |
| Meta descriptions | 107/108 originally present; missing `/explore/` description fixed in GitHub | Spot-check snippets |
| Primary H1 | 108/108 present, one H1 per page | Two pages use the same generic H1 wording; optimize if those pages become indexable |
| Internal asset/page references | 4,250 tested in packaged static site, 0 unresolved after path normalization | Re-test on deployed GitHub Pages hostname |
| Canonical links | 0/108 | Add verified final HTTPS domain canonical paths when domain is acquired; avoid indexing duplicate preview URLs |
| Structured data | 0/108 JSON-LD blocks | Add accurate `Organization`, `Service`, and `BreadcrumbList` schema when relevant; use `LocalBusiness` only with verified identity/contact/address data |
| Draft indexing | 105 draft pages marked `noindex` at source | Maintain until page-level content and branch accuracy approved |
| Sitemap | Production sitemap withheld | Generate only approved indexable URLs for verified final canonical hostname |

## Content and local business verification
- All eight Bahria Town sector shop templates have empty location/contact fields. Obtain each exact street/shop number, Google Maps link, genuine public phone, hours, and permission to use exterior photos.
- Shop existence across Sectors A-H is reported by the owner but exact address information has not been independently provided or verified.
- Sector/block drafts contain repeated generic language. Publishing them for rankings without meaningful local context would create weak location pages and could be viewed as doorway content.
- Do not invent customer reviews, ratings, response times, technician certifications, repair rates, or Google Business Profile listings.
- Universal WhatsApp forms have not been connected to a verified business phone number. They presently create previews, not successful WhatsApp submissions.

## Launch gates
1. Enable GitHub Pages in repository Settings > Pages > Build and deployment > Source: GitHub Actions.
2. On GitHub Free, change the current private repository to public **only after reviewing its files for anything sensitive**; otherwise use a supported GitHub paid plan with private source.
3. Re-run the `Deploy HVAC Near me Preview To GitHub Pages` workflow and verify the Pages URL, navigation, icons, mobile layout, and AC Repair route.
4. Add verified business WhatsApp number and exact physical shop addresses.
5. Expand and approve original sector/block content and local proof.
6. After a custom domain is purchased: configure HTTPS, canonical URLs, validated JSON-LD, and an indexable sitemap; remove `noindex` only from reviewed pages.
