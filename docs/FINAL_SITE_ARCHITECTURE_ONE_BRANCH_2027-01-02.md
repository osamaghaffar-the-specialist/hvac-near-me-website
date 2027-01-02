# HVAC Near me | Final Website Information Architecture
**Architecture version:** 1.0 (2027-01-02)
**Canonical business model:** ONE physical branch only, Iqbal Block, Sector E, Bahria Town Lahore.
**Source:** Owner's latest confirmed decision. Supersedes 49-shop / eight-sector-storefront drafts.

## Website file counts
- HTML files in repository: **109**.
- Active page paths: **101** (including 3 approved locked sources and 98 drafts).
- Legacy sector shop routes: **8**, now `noindex` HTML redirects to the one Iqbal Block branch page.
- Service family URLs: **10** (overview + 9 service categories).
- Location/service-coverage URLs: **62**, not 62 business branches.
- Branch URLs: **2 active pages** (`/branches/` hub and `/branches/iqbal-block/` physical shop detail).
- Blog URLs: **13** (hub + 12 guides).
- Solutions URLs: **4** (hub + 3 solutions).
- Other company/contact/FAQs/policy/explore URLs: **9**.
- Homepage: **1**.

## Approved source lock
- `/` Homepage V16 locked design source. Never rewrite styling without approval.
- `/services/` Services Overview V3 locked design source.
- `/services/ac-repair/` approved AC Repair V1.
- Their source content was not changed by the architecture migration.

## Actual site hierarchy
```
/
├─ services/
│  ├─ ac-repair/
│  ├─ fridge-freezer-repair/
│  ├─ geyser-water-heating/
│  ├─ room-heating/
│  ├─ air-cooler-water-dispenser/
│  ├─ ventilation-ducting/
│  ├─ commercial-hvac/
│  ├─ commercial-refrigeration/
│  └─ hvac-installation-maintenance/
├─ solutions/
│  ├─ residential/
│  ├─ commercial/
│  └─ maintenance/
├─ branches/
│  └─ iqbal-block/                ONE physical storefront only
├─ locations/
│  └─ lahore/
│     └─ bahria-town/
│        ├─ sector-a/ ... sector-h/       8 service-area hubs
│        ├─ 42 sector block landing pages (drafts)
│        ├─ overseas-enclave/ (with four named subarea pages)
│        ├─ safari-villas/
│        └─ golf-view-residencia/ (with Phase 1 and Phase 2)
├─ blog/ (12 guides)
├─ about/, contact/, how-it-works/, our-work/, faqs/
├─ privacy-policy/, terms/, service-pricing/
└─ explore/ (directory of active URLs)
```

## Exact source location pages
Sector A: Babar (1).
Sector B: Umer, Shaheen, Ali, Takbeer, Usman, Awais Qarni, Ghouri, New Shaheen (8).
Sector C: Jasmine, Gardenia, Nargis, Gulbahar, Iris, Gulmohar, Janiper, Chambeli, Tulip (9).
Sector D: AA, BB, CC, DD, EE, Midway Commercial (6, duplicate BB removed).
Sector E: Talha, Johar, Quaid, Nishtar, Iqbal, Rafi, Jinnah (7).
Sector F: Tauheed, Shershah, Ghaznavi, Tipu Sultan, Alamgir, Abu Bakar, Sikandar, Sheikh Saadi (8).
Sector G: Lalak Jan, Rashid Minhas, Sarwar (3).
Sector H: hub only, no verified block-page subdivision.
Also Overseas Enclave with Overseas A / B / B Extension / C, Safari Villas, and Golf View Residencia Phase 1 / 2.

**Important:** Exact official boundaries/labels, and actual service coverage of every named area, must be confirmed before those draft URLs are indexed. Pages must never claim physical shops outside Iqbal Block.

## Navigation and internal linking rules
1. Root homepage always at `/`.
2. Top nav: Home, Services, Service Areas, Our Branch, Contact. Do not label service areas as shops.
3. All location pages link to the single physical branch `/branches/iqbal-block/` and relevant services.
4. Keep only one Google Business Profile corresponding to the real Iqbal Block storefront if eligible; use verified address/real hours and designated areas.
5. Prior `/branches/sector-a/` ... `/branches/sector-h/` URLs are noindex compatibility redirects, not indexable branch pages.
6. Links use normal root-relative paths. GitHub Pages preview builder rebases them to `/hvac-near-me-website/` at deployment time.

## Unique content and SEO gate for EACH page
- Every service page needs original fault examples, applicable equipment types, what the technician checks, scope boundaries, pricing factors, safety notes and genuinely useful FAQs.
- Every sector page needs verified area information and realistic coverage from Iqbal Block; genuine service examples, distinct FAQs, practical address guidance and links to actual blocks.
- Every block page must have distinct locally useful information (correct name/sector, real identifiable landmarks or access guidance, actual services available there, factual explanations, relevant FAQs, internal links). Do not spin a generic template by changing block names.
- Every named community page needs verified parent community and helpful area-specific context; avoid competing near-duplicate doorway pages.
- Each blog guide must be informative, original and safety-appropriate; do not invent customer cases, ratings, technicians' credentials or prices.
- For the one physical branch page obtain genuine street/shop number, plaza, coordinates or correct Maps pin, business phone, WhatsApp, staffed visiting hours, signboard photos and a verified GBP profile.
- Use original imagery and approved Cobalt Luxe blue/white design, card curvature, no icon tiles, consistent font hierarchy, mobile-first layout and no em dash in website copy.
- Valid structured data: `Organization` or `LocalBusiness` after real information is confirmed; `Service` and `BreadcrumbList` when appropriate. Avoid fabricated location markup for sector pages.
- `noindex` remains for all drafts. Approved source pages are also noindexed in the GitHub Pages **preview artifact** pending domain, service phone, and content verification.
- Once a domain is purchased and configured, generate correct HTTPS canonicals, an indexable approved-only sitemap and submit it to Search Console. No ranking can be guaranteed.

## Launch requirements still not supplied
1. Exact Iqbal Block shop address (shop number, plaza, street).
2. Accurate Maps pin / Google Business Profile URL.
3. Official service phone and WhatsApp number.
4. Staffed opening hours, actual customer visiting policy, signboard / real shop images.
5. Operational confirmation of all sector and community service coverage.
6. Distinct original local content and final technical SEO review for draft pages.
7. GitHub Pages deployment verification and mobile navigation / WhatsApp flow QA.

## Reference tracking
- Business configuration: `data/business-and-coverage.json`.
- URL inventory: `docs/ALL_PAGE_URLS.csv`.
- Active browseable structure: `/explore/`.
- Deprecated old eight-shop data template: `data/sector-shop-details.template.json`.
