# HVAC Near me | Navigation and Internal-Link Audit
**Audit date:** 2027-01-02
**GitHub Pages preview:** https://osamaghaffar-the-specialist.github.io/hvac-near-me-website/
**Architecture:** One real physical branch in Iqbal Block, Sector E, Bahria Town Lahore. Other sector/block pages are service-area information.

## User-reported navigation problem
Homepage and Services Overview previously used `#services`, `#solutions`, `#process`, `#areas` and `#faqs` in their main menus. These jumped to same-page sections instead of opening completed landing-page paths.

## Fixed top navigation
| Menu label | Destination |
|---|---|
| Home | `/` |
| Services | `/services/` |
| Solutions | `/solutions/` |
| How It Works | `/how-it-works/` |
| Service Areas | `/locations/lahore/bahria-town/` |
| FAQs | `/faqs/` |
| Blog | `/blog/` |
| Main Branch | `/branches/iqbal-block/` |

These are implemented as ordinary HTML anchor URLs, automatically rebased under the GitHub Pages repository prefix at build time. On the home and services landing pages, the six original primary desktop menu entries retain their visual design. Mobile menus include all major page categories plus the booking form. The universal header and footer on 95 other content pages now connect the page families, with horizontal-scroll mobile support.

## Homepage and Services Overview card connections
- Nine homepage cards now have direct links to their corresponding full service pages. Their original Request Service buttons remain available and move the visitor to the WhatsApp form.
- Nine Services Overview expandable cards also have full-detail links, while their existing Request This Service actions still initiate the booking form.
- Residential and Commercial cards point to the appropriate Solutions detail pages.
- Sector A-H chips link to the correct sector service-area pages. Unconfirmed coverage is not advertised as verified.
- Three featured blog cards are now linked to their actual draft article pages.
- Section-level CTAs link to the Services, Solutions, How It Works, Bahria Town locations, Blog and FAQs hubs.
- The AC Repair locked design, branch hub, sole Iqbal Block page, and All Pages directory have a consistent cross-site navigation system.

## Automated GitHub Actions audit
The `Validate HVAC Near me Website Structure` workflow builds the GitHub Pages artifact and executes:
- `node scripts/check-site-structure.mjs`: page files, assets, noindex, and single-branch model.
- `node scripts/check-whatsapp-number.mjs`: 99 WhatsApp form integrations all point to 923324218325.
- `node scripts/check-site-navigation.mjs`: menu routes, link existence, fragment targets, service details, blog cards, sector chips and orphan pages.

### Latest passing audit
| Check | Result |
|---|---:|
| HTML files | 109 |
| Active pages | 101 |
| Retired sector-shop redirects | 8 |
| Active pages with primary nav | 101 |
| Internal and external link elements audited | 3,684 |
| Fragment links checked | 32 |
| Broken link routes | 0 |
| Broken on-page fragments | 0 |
| Unreachable/orphan active pages | 0 |
| WhatsApp booking forms checked | 99 |
| Wrong WhatsApp numbers | 0 |
| Validation failures | 0 |

**GitHub Pages publishing:** Deploy workflow for commit `c7325d56120a5f729e814dca66518dc06132d943` completed successfully, with GitHub Actions reporting the Pages deployment URL above.

**Quality gate:** A successful link/navigation audit is not a substitute for real-device visual testing. The GitHub Pages preview intentionally remains `noindex` until unique location-specific content, exact Iqbal Block street/shop address and Maps pin are verified, together with final SEO, mobile accessibility and user-testing approvals. Google rankings are not guaranteed.

## Regression prevention
The new `scripts/check-site-navigation.mjs` test runs on every push to main through `.github/workflows/validate-site.yml`. Broken links, missing expected top-nav routes and orphan active pages fail CI.


## Global Header Correction, Source Parity & Browser QA (2027-01-02)

### Root cause
Although the previous Pages builder injected a shared header into the generated HTML, the original `how-it-works/index.html`, Solutions and most other source pages still had an unrelated `<header class="nav">` design. Opening or previewing those HTML files directly showed a different header. The previous consistency test checked only build output, which did not catch this source-vs-build discrepancy.

### Permanent fix
- `scripts/shared-site-header.mjs`: one centrally maintained Cobalt Luxe glass header; transform is idempotent for source and build.
- `scripts/sync-page-headers.mjs`: synchronized all 101 real-page HTML sources, leaving the eight retired redirect pages intact.
- Commit `69c4900` updated 101 original HTML files. Each now includes the exact same shared header stylesheet, logo, navigation, bare WhatsApp icon, Contact/Booking CTA, and mobile menu.
- `scripts/build-github-pages.mjs`: applies the shared header again at publish time without duplicating styles/scripts.
- `scripts/check-source-headers.mjs`: fails CI if any original HTML source uses another header template or if the shared CSS differs.
- `scripts/check-browser-header.mjs`: opens 101 pages in real headless Chromium at 1440px, compares header geometry and computed styles to Homepage, checks logo/WhatsApp image loads, and tests mobile header/menu at 390px on 10 representative pages.
- The active blue nav item correctly changes by page; geometry and design stay unchanged.

### Verified outcomes
- **101/101 source pages** have a shared header; **one CSS variant** only.
- **101/101 rendered desktop pages** match the Homepage header geometry and computed styling (0 mismatches).
- **10/10 mobile menus** open and close correctly at 390px viewport.
- **109/109 HTML files** compile; 8 retired branch redirects remain noindex.
- **0 broken internal routes**, **0 broken fragment links**, **0 orphan active pages**.
- **99/99 WhatsApp forms** point to the official international number `923324218325`.
- GitHub Pages deployment and the full source, navigation, booking and Chrome browser QA workflows are required to pass after changes.
- Screenshot artifacts under the `hvac-header-consistency-screenshots` Actions artifact allow later desktop/mobile comparison.

### Scope note
This audit verifies shared HEADER visual geometry and menu functionality, not that every page's hero, content, or footer has identical styling. Different page bodies remain service-specific and are intentionally preserved. Browser caches may require a hard reload immediately after Pages deployment.
