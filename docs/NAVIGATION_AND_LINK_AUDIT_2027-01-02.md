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
