const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { pathToFileURL } = require('node:url');
const visibility = require('../src/config/siteFeatures.cjs');

(async () => {
  assert.equal(visibility.siteFeatures.financialRiskMeter, false);
  assert.equal(visibility.siteFeatures.pms, false);
  assert.equal(visibility.siteFeatures.publicPhoneNumbers, false);
  const contactText = 'Email: info@example.com\n\u2022 Phone: +91 9810353354 or +91 9711119175\n\u2022 Address: New Delhi';
  assert.equal(visibility.publicPhoneText(contactText), 'Email: info@example.com\n\u2022 Address: New Delhi');
  for (const suffix of ['', '/', '?source=old-link', '#results', '/results']) {
    assert.equal(visibility.isPublicRoute('/calculators/financial-risk-meter' + suffix), false);
  }
  for (const suffix of ['', '/', '?source=old-link', '#details', '/details']) {
    assert.equal(visibility.isPublicRoute('/services/portfolio-management' + suffix), false);
  }
  assert.equal(visibility.isPublicRoute('/services/alternative-investment-funds'), true);
  assert.equal(visibility.pmsCopy('PMS / AIF', 'Alternative Investment Funds (AIF)'), 'Alternative Investment Funds (AIF)');
  assert.equal(visibility.isPmsVisible('Portfolio Management Services'), false);
  assert.equal(visibility.isPmsVisible('PMS'), false);
  assert.equal(visibility.isPmsVisible('Alternative Investment Funds'), true);
  for (const route of ['/', '/calculators', '/calculators/goal-sip', '/calculators/sip', '/blogs', '/calculators/financial-risk-meter-other']) {
    assert.equal(visibility.isPublicRoute(route), true);
  }
  const config = (await import(pathToFileURL(path.resolve('next.config.mjs')).href)).default;
  const redirects = await config.redirects();
  assert.deepEqual(redirects, [
    { source: '/calculators/financial-risk-meter/:path*', destination: '/calculators', permanent: false },
    { source: '/services/portfolio-management/:path*', destination: '/services', permanent: false },
  ]);
  assert.ok(require('../next-sitemap.config.js').exclude.includes('/calculators/financial-risk-meter'));
  assert.ok(require('../next-sitemap.config.js').exclude.includes('/services/portfolio-management'));

  // Exercise restoration using an isolated copy; never alter the real visibility control.
  const restored = { module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync(path.resolve('src/config/siteFeatures.cjs'), 'utf8').replace('financialRiskMeter: false', 'financialRiskMeter: true'), restored);
  assert.equal(restored.module.exports.hiddenRoutes.length, 1);
  assert.equal(restored.module.exports.isPublicRoute('/calculators/financial-risk-meter'), true);
  assert.equal(restored.module.exports.isPublicRoute('/services/portfolio-management'), false);
  const pmsRestored = { module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync(path.resolve('src/config/siteFeatures.cjs'), 'utf8').replace('pms: false', 'pms: true'), pmsRestored);
  assert.equal(pmsRestored.module.exports.isPublicRoute('/services/portfolio-management'), true);
  assert.equal(pmsRestored.module.exports.isPublicRoute('/calculators/financial-risk-meter'), false);
  assert.equal(pmsRestored.module.exports.pmsCopy('PMS / AIF', 'AIF'), 'PMS / AIF');
  assert.equal(pmsRestored.module.exports.isPmsVisible('PMS'), true);
  const phonesRestored = { module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync(path.resolve('src/config/siteFeatures.cjs'), 'utf8').replace('publicPhoneNumbers: false', 'publicPhoneNumbers: true'), phonesRestored);
  assert.equal(phonesRestored.module.exports.publicPhoneText(contactText), contactText);
  assert.equal(phonesRestored.module.exports.siteFeatures.pms, false);
  console.log('Visibility checks passed: hidden routes, temporary redirects, sitemap exclusion and reversible restoration.');
})().catch(error => { console.error(error); process.exitCode = 1; });
