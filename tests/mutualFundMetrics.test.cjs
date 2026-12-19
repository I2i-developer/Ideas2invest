const assert = require('node:assert/strict');
const { parseNavDate, anniversary, buildFundMetrics, buildAumIndex } = require('../src/utils/mutualFundMetrics.cjs');
const now = Date.UTC(2026, 11, 19);
const fund = { schemeCode: '123456', isin: 'TEST123', category: 'small_cap', logo: '/logo.svg' };
const source = {
  status: 'SUCCESS',
  meta: { scheme_code: 123456, isin_growth: 'TEST123', scheme_name: 'Example Fund - Regular Plan - Growth', scheme_type: 'Open Ended Schemes', scheme_category: 'Equity Scheme - Small Cap Fund' },
  data: [
    { date: '18-12-2026', nav: '200' },
    { date: '18-12-2025', nav: '160' },
    { date: '18-12-2023', nav: '100' },
    { date: '17-12-2021', nav: '80' },
  ],
};
assert.equal(parseNavDate('31-02-2026'), null);
assert.equal(parseNavDate('bad'), null);
assert.equal(anniversary(Date.UTC(2024, 1, 29), 1), Date.UTC(2023, 1, 28));
let result = buildFundMetrics(fund, source, now);
assert.equal(result.navDate, '2026-12-18');
assert.equal(result.returns['1Y'], 25, '1Y is absolute NAV growth');
assert.ok(Math.abs(result.returns['3Y'] - ((2 ** (365 / 1096) - 1) * 100)) < 1e-10);
assert.ok(result.returns['5Y'] > 19 && result.returns['5Y'] < 21);
// Calculate against the latest NAV's anniversary, not the date the page was opened.
assert.deepEqual(buildFundMetrics(fund, source, now + 3 * 86400000).returns, result.returns);
result = buildFundMetrics(fund, { ...source, data: source.data.slice(0, 2) }, now);
assert.equal(result.returns['3Y'], null);
assert.equal(result.returns['5Y'], null);
assert.equal(buildFundMetrics(fund, source, now + 10 * 86400000), null, 'stale schemes are excluded');
assert.equal(buildFundMetrics({ ...fund, isin: 'WRONG' }, source, now), null);
assert.equal(buildFundMetrics(fund, { ...source, meta: { ...source.meta, scheme_code: 999 } }, now), null);
assert.equal(buildFundMetrics(fund, { ...source, meta: { ...source.meta, scheme_name: 'Example - Direct Plan - Growth' } }, now), null);
const falling = { ...source, data: [{ date: '18-12-2026', nav: '80' }, { date: '18-12-2025', nav: '100' }] };
assert.ok(Math.abs(buildFundMetrics(fund, falling, now).returns['1Y'] + 20) < 1e-10, 'negative returns are preserved');
const aum = buildAumIndex({ data: [{ schemes: [
  { AMFI_Code: 123456, AverageAumForTheMonth: { ExcludingFundOfFundsDomesticButIncludingFundOfFundsOverseas: 250000, FundOfFundsDomestic: 0 } },
  { AMFI_Code: 999, AverageAumForTheMonth: { ExcludingFundOfFundsDomesticButIncludingFundOfFundsOverseas: null, FundOfFundsDomestic: 0 } },
] }] });
assert.equal(aum.get('123456'), 2500, 'AMFI lakh amounts are converted to crore');
assert.equal(aum.has('999'), false, 'missing AUM is not misrepresented as zero');
assert.equal(buildAumIndex(null).size, 0);
console.log('Fund return methodology, dates, identity, missing history and AUM-unit tests passed.');
