const assert = require('node:assert/strict');
const originalFetch = global.fetch;
const originalNow = Date.now;
let now = Date.UTC(2026, 11, 19);
Date.now = () => now;
const fund = { schemeCode: '123456', isin: 'TEST123', category: 'small_cap', logo: '/logo.svg' };
let outage = false;
let calls = 0;
global.fetch = async url => {
  calls++;
  if (outage) throw new Error('Simulated provider outage');
  let body;
  if (url.includes('api.mfapi.in')) body = {
    status: 'SUCCESS', meta: { scheme_code: 123456, isin_growth: 'TEST123', scheme_name: 'Example - Regular Plan - Growth', scheme_type: 'Open Ended Schemes', scheme_category: 'Equity Scheme - Small Cap Fund' },
    data: [{ date: '18-12-2026', nav: '120' }, { date: '18-12-2025', nav: '100' }],
  };
  else if (url.includes('periodId=')) body = { selectedPeriod: 'July - September 2026', data: [{ schemes: [{ AMFI_Code: 123456, AverageAumForTheMonth: { ExcludingFundOfFundsDomesticButIncludingFundOfFundsOverseas: 20000, FundOfFundsDomestic: 0 } }] }] };
  else if (url.includes('fyId=')) body = { data: { periods: [{ id: 12, period: 'July - September 2026' }] } };
  else body = { data: [{ id: 34, financial_year: 'April 2026 - March 2027' }] };
  return { ok: true, json: async () => body };
};

(async () => {
  try {
    const modulePath = require.resolve('../src/utils/exploreFundData.cjs');
    delete require.cache[modulePath];
    const { getExploreFunds } = require(modulePath);
    const [first, shared] = await Promise.all([getExploreFunds([fund]), getExploreFunds([fund])]);
    assert.equal(first.funds.length, 1);
    assert.equal(first.funds[0].averageAumCr, 200);
    assert.equal(first.aumPeriod, 'July - September 2026');
    assert.deepEqual(first.funds, shared.funds);
    assert.equal(calls, 4, 'concurrent requests share upstream NAV and AUM work');
    await getExploreFunds([fund]);
    assert.equal(calls, 4, 'cache avoids repeated downloads');
    outage = true;
    now += 2 * 60 * 60 * 1000;
    const fallback = await getExploreFunds([fund]);
    assert.equal(fallback.stale, true);
    assert.equal(fallback.funds[0].navDate, '2026-12-18', 'cached data keeps its actual NAV date');
    now += 2 * 24 * 60 * 60 * 1000;
    const expired = await getExploreFunds([fund]);
    assert.equal(expired.funds.length, 0, 'old cache is not served indefinitely');
    delete require.cache[modulePath];
    const coldOutage = await require(modulePath).getExploreFunds([fund]);
    assert.equal(coldOutage.funds.length, 0);
    assert.equal(coldOutage.aumPeriod, null);
    console.log('Shared cache, refresh, dated outage fallback and cold-failure tests passed.');
  } finally {
    global.fetch = originalFetch;
    Date.now = originalNow;
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
