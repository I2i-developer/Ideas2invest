// Temporary due-diligence controls. Re-enable only after review, then rebuild/deploy.
const siteFeatures = Object.freeze({
  financialRiskMeter: false,
  externalReviews: false,
  aiAssistant: false,
  pms: false,
  publicPhoneNumbers: false,
  byTheNumbers: false,
  aboutJourney: false,
  aboutCompanyAndDirectorsNav: false,
  planningServices: false,
});

const hiddenRouteRedirects = [
  ...(!siteFeatures.financialRiskMeter ? [{ source: '/calculators/financial-risk-meter', destination: '/calculators' }] : []),
  ...(!siteFeatures.pms ? [{ source: '/services/portfolio-management', destination: '/services' }] : []),
  ...(!siteFeatures.planningServices ? [{ source: '/blogs/goal-based-financial-planning', destination: '/blogs' }] : []),
];
const hiddenRoutes = hiddenRouteRedirects.map(route => route.source);

function pmsCopy(original, temporary) {
  return siteFeatures.pms ? original : temporary;
}

function isPmsVisible(text = '') {
  return siteFeatures.pms || !/\bpms\b|portfolio[\s-]+management/i.test(text);
}

function publicPhoneText(text) {
  return siteFeatures.publicPhoneNumbers ? text : text.replace(/\n\u2022 Phone:[^\n]*/g, '');
}

function isPlanningContentVisible(text = '') {
  return siteFeatures.planningServices || !/\bplann(?:ing|ers?)\b|goal[\s-]+(?:based|driven|oriented)/i.test(text);
}

function hasBespokeWording(text = '') {
  return /\b(?:tailor(?:ed|ing|[\s\-\u2010-\u2015]?made)?|bespoke|customi[sz](?:e[ds]?|ing|able|ations?)|personali[sz](?:e[ds]?|ing|ations?)|made[\s-]+to[\s-]+measure|custom[\s-]+built)\b/i.test(text);
}

function isPublicRoute(value = '') {
  const pathname = value.split(/[?#]/)[0].replace(/\/+$/, '') || '/';
  return !hiddenRoutes.some(route => pathname === route || pathname.startsWith(route + '/'));
}

module.exports = { siteFeatures, hiddenRoutes, hiddenRouteRedirects, isPublicRoute, pmsCopy, isPmsVisible, publicPhoneText, isPlanningContentVisible, hasBespokeWording };
