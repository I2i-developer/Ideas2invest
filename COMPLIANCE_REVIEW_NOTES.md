# Temporary public-site controls for AMFI review

These changes reduce identified public-content risks. They are not a certification of AMFI, SEBI, advertising, tax, insurance or other regulatory compliance. A qualified compliance reviewer should approve the public site and the underlying business practices before due diligence.

## Reversible visibility controls

`src/config/siteFeatures.cjs` is the single control point. The current inventory and restoration instructions are maintained in [HIDDEN_FEATURES.md](HIDDEN_FEATURES.md). Eight independently controlled features are currently paused:

- `aboutCompanyAndDirectorsNav`: the specific About Company and Directors submenu entry is hidden in desktop and mobile navigation. This does not hide the parent About Us link or restrict access to the About page.

- `aboutJourney`: the full “Big Journeys Begin With Small Steps” timeline section is hidden from the About page, with its original component and content preserved.

- `byTheNumbers`: the company statistics section is temporarily hidden globally at its component boundary; original data and animations are preserved.
- `publicPhoneNumbers`: both business numbers, call links, phone-bearing WhatsApp shortcuts and structured-data telephone values are hidden. Email contact and enquiry forms remain available. Original values and functionality remain available through the switch.

- `pms`: PMS pages, links, mixed-page copy, FAQs, comparisons, public metadata and enquiry choices are temporarily hidden. Direct service-page visits redirect to `/services`. Original implementation and wording remain in source. The original machine-readable summary is archived under `src/data/archives/llms-before-pms-hide.txt`.

- `financialRiskMeter`: public links are filtered out of the header, footer and HTML sitemap. The optional homepage calculator component uses Goal SIP instead if mounted (that component was already commented out). Two blog buttons lead to the calculators directory. Direct Risk Meter visits temporarily redirect to `/calculators`; the page has a second render guard, noindex metadata, and is excluded from generated XML sitemaps. The implementation, original link records and assets remain available. Redirect responses do not carry a noindex header; the rendered page safeguard and sitemap exclusion are separate controls.
- `externalReviews`: the homepage review section and external review script are paused. Original customer statements are preserved, not rewritten. Future third-party content needs review before re-enabling.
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
