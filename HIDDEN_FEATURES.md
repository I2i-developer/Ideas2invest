# Temporarily hidden website features

Updated 1 December 2026. This is the central record of features recently hidden for the AMFI due diligence review, including subsequent restorations. Their implementation is preserved. Visibility settings are in `src/config/siteFeatures.cjs`; changes take effect after rebuilding and deploying.

| Feature | Current state | Setting | Public behaviour |
| --- | --- | --- | --- |
| Portfolio Management Services (PMS) | Hidden | `pms: false` | The service page redirects temporarily to `/services`. PMS links, cards, enquiry options, FAQs, blog tags and references, NRI references, SIF comparisons and related-service content are hidden or use alternate copy. PMS is omitted from public metadata, structured data, the XML/HTML sitemaps and `llms.txt`. |
| Financial Risk Meter | Hidden | `financialRiskMeter: false` | Its page redirects temporarily to `/calculators`; public links and sitemap entries are hidden. Original calculator code and assets remain. |
| AI assistant | Paused | `aiAssistant: false` | The floating assistant is hidden. Both `/api/ai-chat` and `/api/ai-chat-old` return temporary-unavailability responses before calling external model/fund services. |
| External customer reviews | Re-enabled on 1 December 2026 | `externalReviews: true` | Restored at the user's request. The homepage testimonials section and original Google review widget/script are enabled. Third-party review text is displayed as supplied, without rewriting it. |
| SIF announcement popup | Hidden with PMS | Follows `pms: false` | Both desktop and mobile posters contain the baked-in phrase “Before PMS”. The popup is paused without changing the original images. The SIF service page remains available. |
| Public business phone numbers | Hidden | `publicPhoneNumbers: false` | +91 98103 53354 and +91 97111 19175 are hidden in the topbar, footer, contact cards, map contact details, grievance copy, thank-you page and structured data. Call links and direct WhatsApp shortcuts are hidden too. Original numbers remain in source for restoration. Email contact and enquiry forms remain available. |
| By the Numbers section | Hidden | `byTheNumbers: false` | The company statistics section is hidden wherever the Counter component is used, including the About page. The original figures, icons and animated counters remain in source. |
| Big Journeys Begin With Small Steps | Hidden on About | `aboutJourney: false` | The full journey timeline section is hidden from the About page. Its original component, milestones, images and animations remain available for restoration. |
| About Company and Directors navbar item | Hidden in navbar | `aboutCompanyAndDirectorsNav: false` | This submenu entry is hidden in desktop and mobile navigation. The About Us parent item, other submenu entries and the `/about` page remain available. The original label and destination are preserved. |
| Planning-service content | Hidden and revised | `planningServices: false` | The Strategic Planning Process section and dedicated goal-based financial planning article are hidden. The article temporarily redirects to `/blogs` and is excluded from listings and sitemaps. News items containing planning language are filtered without rewriting third-party text. Public service copy, calculator labels, enquiry options, blog categories and metadata use information/illustrative-calculation wording instead. |

## Restoring a feature

1. Set the relevant flag to `true` in `src/config/siteFeatures.cjs` after the applicable review. Each feature can be restored independently.
2. For PMS, also restore the machine-readable summary by copying `src/data/archives/llms-before-pms-hide.txt` to `public/llms.txt`. Reconcile any later edits to the public summary before replacing it. Public page copy and links restore automatically through the flag; the next build restores sitemap eligibility.
3. Run `npm run test:visibility` with the expected states updated as appropriate, `npm run test:lead`, and `npm run build`. Verify the restored pages, navigation, enquiry forms and structured data before deploying.

Restoring `publicPhoneNumbers` also restores the direct call and WhatsApp shortcuts. General WhatsApp sharing links for articles and calculator reports are independent and remain available because they do not contain either business number. External business listings and previously cached content are not changed by this switch.

The original PMS page remains at `src/app/services/portfolio-management/page.js`. Original service data, FAQs and comparison content remain in their existing source modules. `pmsCopy(original, temporary)` retains mixed-page wording while selecting the temporary version. SIF comparison rows retain their original PMS column in source and omit that column while hidden. Original PMS images remain stored for restoration and are not rendered by public pages while hidden.

## Other temporary presentation changes

**Comprehensive Financial Planner** is currently displayed as **Comprehensive Financial Calculator**. Its functionality and `/calculators/comprehensive` URL remain available. The displayed title is in the calculator component, `src/data/bannerData.js` and the page metadata; navigation, footer and breadcrumbs also use Calculator. This is a name change, not a hidden feature.

Public advisory wording and several guarantee claims were previously revised. Those are content corrections rather than paused functionality; details are in `COMPLIANCE_REVIEW_NOTES.md`. Historical commented-out components unrelated to these changes are not part of this recent-hide register.

The current distributor label in website text is **AMFI-registered Mutual Fund & SIF Distributor**. The archived machine-readable summary also uses this label so restoring PMS does not restore the older wording. The hidden SIF poster images remain preserved originals; their baked-in distributor wording and PMS references need updating before reusing those images publicly.

Original wording changed during the planning-language pass is recorded in `src/data/archives/planning-wording-20261130.json`, with file paths and replacement details. This is a review archive, not a public page or an automatic rollback script. Changing `planningServices` to `true` restores the hidden process section, article eligibility and news visibility; it does not undo the revised wording elsewhere. Restore any wording selectively only after review. Calculator formulas, inputs and existing URLs remain available. Formal product terms such as Systematic Investment Plan, Direct Plan, Regular Plan and Term Plan retain their correct names. Original customer quotations remain unchanged. External Google reviews were re-enabled on 1 December 2026 at the user's request. Internal identifiers and image filenames containing planning terms are preserved to avoid breaking code or assets.

These changes do not remove search-engine caches, external media or previously downloaded content. They do not certify regulatory compliance. Production deployment status must be checked separately; editing this repository does not update the live website automatically.

The subsequent service-wording pass replaced public claims using tailored, tailor-made, bespoke, customised/customized and personalised/personalized terminology with product-information and process-support wording. Negative disclaimers were rephrased without removing their suitability/professional-consultation boundaries. Original changed text is recorded in `src/data/archives/bespoke-wording-20261130.json`. Third-party news items with this wording are filtered rather than rewritten, independently of the planning-service flag. Original customer quotes, currently hidden product descriptions and technical asset filenames remain unchanged; review those originals before restoring a paused feature. Calculator inputs such as Custom Goal remain available because they describe user-entered data, not a bespoke service.
