const assert = require('node:assert/strict');
const { tickerFunds, parseFundQuote } = require('../src/data/tickerFunds.cjs');

const now = Date.UTC(2026, 11, 19, 12);
const fund = tickerFunds[0];
const quote = {
  status: 'SUCCESS',
  meta: {
    scheme_code: Number(fund.schemeCode), fund_house: fund.fundHouse, isin_growth: fund.isin,
    scheme_name: 'DSP Flexi Cap Fund - Regular Plan - Growth',
    scheme_type: 'Open Ended Schemes', scheme_category: 'Equity Scheme - Flexi Cap Fund',
  },
  data: [{ nav: '108.6870', date: '18-12-2026' }],
};

assert.equal(tickerFunds.length, 13);
assert.equal(new Set(tickerFunds.map(f => f.schemeCode)).size, 13);
assert.equal(new Set(tickerFunds.map(f => f.fundHouse)).size, 13);
assert.equal(parseFundQuote(fund, quote, now).nav, 108.687);
assert.equal(parseFundQuote(fund, quote, now).name, quote.meta.scheme_name);
// Stale/discontinued schemes, wrong plans and mismatched quotes must be excluded.
for (const change of [
  { status: 'FAIL' }, { data: [] },
  { data: [{ nav: '100', date: '01-12-2026' }] },
  { data: [{ nav: '100', date: '31-02-2026' }] },
  { data: [{ nav: '100', date: '25-12-2026' }] },
  { data: [{ nav: 'invalid', date: '18-12-2026' }] },
  { data: [{ nav: '0', date: '18-12-2026' }] },
  { meta: { ...quote.meta, scheme_code: 123 } },
  { meta: { ...quote.meta, isin_growth: 'WRONG' } },
  { meta: { ...quote.meta, fund_house: 'Another Mutual Fund' } },
  { meta: { ...quote.meta, scheme_type: 'Close Ended Schemes' } },
  { meta: { ...quote.meta, scheme_name: 'DSP Flexi Cap Fund - Direct Plan - Growth' } },
  { meta: { ...quote.meta, scheme_name: 'DSP Index Fund - Regular Plan - Growth' } },
]) assert.equal(parseFundQuote(fund, { ...quote, ...change }, now), null);

assert.ok(parseFundQuote(fund, quote, Date.UTC(2026, 11, 21)), 'Weekend NAVs remain usable');
assert.equal(parseFundQuote(fund, null, now), null);
console.log('Ticker scheme identity, active NAV, plan and invalid-data checks passed.');
