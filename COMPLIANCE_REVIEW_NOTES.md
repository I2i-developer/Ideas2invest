# Temporary public-site controls for AMFI review

These changes reduce identified public-content risks. They are not a certification of AMFI, SEBI, advertising, tax, insurance or other regulatory compliance. A qualified compliance reviewer should approve the public site and the underlying business practices before due diligence.

## Reversible visibility controls

`src/config/siteFeatures.cjs` is the single control point. The current inventory and restoration instructions are maintained in [HIDDEN_FEATURES.md](HIDDEN_FEATURES.md). Eight independently controlled features are currently paused. External Google reviews were re-enabled at the user's request on 1 December 2026:

- `planningServices`: the planning process section and dedicated goal-based planning article are hidden, and matching news items are filtered without altering third-party wording. General site copy and calculator descriptions use information and illustrative-calculation language. Original changed wording is retained in `src/data/archives/planning-wording-20261130.json`; formal product names and calculator mathematics are preserved. This is a wording/visibility change, not a regulatory approval of the underlying activities.

- `aboutCompanyAndDirectorsNav`: the specific About Company and Directors submenu entry is hidden in desktop and mobile navigation. This does not hide the parent About Us link or restrict access to the About page.

- `aboutJourney`: the full “Big Journeys Begin With Small Steps” timeline section is hidden from the About page, with its original component and content preserved.

- `byTheNumbers`: the company statistics section is temporarily hidden globally at its component boundary; original data and animations are preserved.
- `publicPhoneNumbers`: both business numbers, call links, phone-bearing WhatsApp shortcuts and structured-data telephone values are hidden. Email contact and enquiry forms remain available. Original values and functionality remain available through the switch.

- `pms`: PMS pages, links, mixed-page copy, FAQs, comparisons, public metadata and enquiry choices are temporarily hidden. Direct service-page visits redirect to `/services`. Original implementation and wording remain in source. The original machine-readable summary is archived under `src/data/archives/llms-before-pms-hide.txt`.

- `financialRiskMeter`: public links are filtered out of the header, footer and HTML sitemap. The optional homepage calculator component uses Goal SIP instead if mounted (that component was already commented out). Two blog buttons lead to the calculators directory. Direct Risk Meter visits temporarily redirect to `/calculators`; the page has a second render guard, noindex metadata, and is excluded from generated XML sitemaps. The implementation, original link records and assets remain available. Redirect responses do not carry a noindex header; the rendered page safeguard and sitemap exclusion are separate controls.
- `aiAssistant`: the global assistant is paused and both current and legacy chat APIs return a temporary-unavailability response before making an external model request. The existing fund-suggestion implementation is preserved for separate suitability, claims and compliance review.

To restore a feature after approval, set its flag to `true`, rebuild and deploy. Restoring the Risk Meter flag automatically restores its original links, page and sitemap eligibility. No source files need to be recovered or rewritten. Pausing the assistant or review widget is independent of the Risk Meter.

## Wording changes

Public first-party copy uses information, distribution support or guidance where it previously presented Ideas2Invest as providing advice. Own-service advisor labels and the broken Wealth Advisory button were changed. Disclaimers still distinguish general information from personalised professional recommendations. Selected claims about guaranteed capital, impossible losses, regulatory protection, blanket direct-plan recommendations and a tax grandfathering assertion were corrected or qualified.

Original unpublished customer quotes and commented historical code remain in source. Image filenames containing `advice` are retained to avoid breaking assets; they are not public service claims. Original PMS terminology, including the formal third-party category **Advisory PMS**, is preserved in source but hidden from public pages while PMS is paused.

## Review required before sign-off

- Verify ARN validity, permitted activities, current disclosures, distributor identity/tagline presentation, commissions, conflicts and product-specific advertising requirements against actual registrations and agreements.
- Review every product page, article, illustration, historical statistic, return ranking and calculator assumption for current accuracy, sourcing, risk disclosures and suitability. This wording pass is not a complete legal or financial fact-check of all historical content.
- Verify PMS/AIF/SIF, insurance, loans, deposits, GIFT City and NRI/tax descriptions against the business's actual authorised role; terminology changes do not authorise a regulated activity.
- Review poster images, embedded media, linked downloads and third-party destinations separately; changing text in this repository does not change text baked into images or content hosted elsewhere.
- Review the updated disclaimer and terms with a qualified professional. Recommendations can remain regulated even when called suggestions.
- Deploy the reviewed build and verify the live domain. Search-engine caches, previously downloaded pages and old screenshots cannot be removed by a site rebuild. Temporary redirects and sitemap exclusion do not guarantee immediate search removal.

Primary reference documents consulted:

- [AMFI guidance on MFD nomenclature](https://www.amfiindia.com/Themes/Theme1/downloads/AMFI_GUIDANCE_ON_MFD_NOMENCLATURE.pdf)
- [AMFI revised code of conduct for mutual fund distributors](https://www.amfiindia.com/Themes/Theme1/downloads/RevisedCodeofConductforMutualFundDistributors-April2022.pdf)
- [SEBI investment adviser FAQs](https://www.sebi.gov.in/sebi_data/faqfiles/sep-2024/1727418139473.pdf)

## Previous validation before the PMS pause

- Production build completed, including Next.js lint/type validation and XML sitemap generation.
- Changed JavaScript/JSX files passed targeted ESLint checks with no warnings or errors.
- `npm run test:visibility` passed, including an isolated simulation of restoring the Risk Meter flag. Existing `npm run test:lead` also passed.
- HTTP checks covered 84 public pages: no Risk Meter links and no visible standalone `advice` word. This is a text/link check, not a regulatory certification or OCR of imagery.
- Four direct Risk Meter URL variants returned temporary redirects to `/calculators`. Both chat API endpoints returned the expected unavailable response with no fund suggestions.
- Chrome checks passed at 1440px, 768px and 390px, including the expanded mobile calculator menu: no Risk Meter entry, AI assistant, external review script, horizontal overflow or uncaught runtime exceptions.
- Repository code graph updated. Original implementation and archived quotations preserved.

The build was verified in an isolated copy outside OneDrive to avoid filesystem build-cache issues. No production deployment is included in this change.

## PMS visibility validation on 30 November 2026

- Production build and sitemap generation passed. Visibility/restoration tests and existing lead-protection tests passed.
- An HTTP crawl checked 83 public pages for PMS text, links, metadata, image labels and JSON-LD references; none remained. The public machine-readable summary was checked separately.
- Eight direct-URL variants across PMS and the Risk Meter returned the expected temporary redirects.
- Chrome checks passed at 1440px, 768px and 390px: the PMS menu entry and enquiry option were absent, AIF remained available, SIF comparison headings and rows had matching columns, the PMS-bearing popup stayed hidden, and there was no document overflow or runtime exception.
- The SIF poster images were visually inspected and preserved; their PMS wording is why the popup is paused with PMS.
- Targeted linting reported no errors. The previously existing `jsx-a11y/alt-text` warning on the poster's image spread remains; that image receives its alt text through `getImageProps` and the popup is currently hidden.
- Full-content screenshots and code-graph updates were completed locally. No production deployment was performed.

## Public phone visibility validation on 30 November 2026

- Production build, visibility/restoration tests and existing lead-protection tests passed. Targeted linting had no errors; pre-existing image-optimisation warnings in Footer and ContactCards remain.
- The 83-page HTTP crawl found neither business number nor call links in public text, attributes, links or JSON-LD. Earlier PMS/Risk Meter hiding checks also continued to pass.
- Desktop and mobile Chrome checks covered the homepage, contact page, grievance page and the gated thank-you page. Both numbers and direct call/WhatsApp links were absent; email remained available and the thank-you support section used the email fallback. No form was submitted for these checks.
- The current distributor label also rendered correctly with its ampersand. No production deployment was performed.

## Planning wording validation on 30 November 2026

- Public financial/goal-based planning service wording, related planner labels, planning-call invitations and associated metadata were removed or rewritten as information, distribution support or illustrative calculations. Formal product names remain accurate.
- The Strategic Planning Process component and dedicated planning article are paused. Blog listings, related articles and both normal/additional XML sitemap paths omit the article. Direct visits temporarily redirect to `/blogs`.
- Original changed wording and replacement details are archived in `src/data/archives/planning-wording-20261130.json`. Original third-party customer quotations were not rewritten; their display remains paused.
- Production build, sitemap generation, visibility/restoration tests and lead-protection tests passed. Targeted linting reported no errors; existing image-optimisation and news-hook warnings remain.
- An 82-page HTTP crawl found no planning-language matches in public text, labels, metadata or JSON-LD, and no links to the hidden article. It also confirmed the previous PMS, Risk Meter and phone-number controls still work. Twelve redirect variants across the three hidden routes passed.
- Desktop and mobile Chrome checks covered the homepage, About, Services, the Target SIP and Comprehensive calculators, the blog hub and news. The calculator example produced its Calculation Summary without planning wording. Controlled news fixtures confirmed that planning-language stories were hidden while other news remained visible; no real news API request was needed for this check.
- Calculator numeric constants and operators were checked against the original source and remained unchanged. This is a wording/visibility validation, not a certification of calculator suitability or regulatory compliance. Source identifiers, image filenames and non-public archives may retain historical terminology.
- No production deployment was performed.

## Bespoke service wording validation on 30 November 2026

- Public tailored/tailor-made, bespoke, customised/customized and personalised/personalized service claims were rephrased as product information, documentation, coverage options and transaction support. Full claims were rewritten where changing a single adjective would leave the same implication.
- Disclaimers still distinguish general information from suitability assessments and recommendations for individual circumstances, and still direct readers to appropriately qualified professionals. Privacy/cookie text retains its information-use and browsing-preference disclosures.
- Original changed wording is recorded in `src/data/archives/bespoke-wording-20261130.json`. Original customer quotations, currently hidden PMS/risk/planning content and technical asset filenames are preserved. No matching wording was found inside SVG asset text.
- News filtering applies to fresh and cached responses and to the client display. Stories containing the targeted wording are omitted without rewriting third-party articles. Tests cover British/American spellings and variants such as tailor-made, tailormade, made-to-measure and custom-built; a calculator's Custom Goal input is unaffected.
- Production build, sitemap generation, visibility tests and lead-protection tests passed. Targeted linting reported no errors; the existing news-hook dependency and image-optimisation warnings remain.
- An 82-page HTTP crawl found no targeted wording in public text, labels, metadata or JSON-LD, and no regressions to the earlier planning, PMS, Risk Meter or phone controls. Machine-readable summary and redirect checks passed.
- Desktop and mobile checks passed on Home, About, Services, Contact, NRI Services, FAQ, Change Distributor, the Comprehensive calculator and News. The calculator example produced its summary. Controlled news fixtures hid the bespoke-service story and retained the ordinary market story. No real news API request was needed for that check.
- The final build was checked against the edited source. No production deployment was performed.

## Google reviews restored on 1 December 2026

At the user's explicit request, `externalReviews` is enabled again. This restores the homepage review section and the existing Google review widget/script. Other feature switches are unchanged. External review text is not rewritten or passed through the first-party wording/news filters; previous validation results above describe the site before this restoration. The source change requires rebuilding and deploying to update the live site.
