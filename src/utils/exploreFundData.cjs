const { buildFundMetrics, buildAumIndex } = require('./mutualFundMetrics.cjs');
const HOUR = 60 * 60 * 1000;
const historyCache = new Map();
let aumCache;
let aumPending;

async function fetchJson(url) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(12000),
    headers: { Accept: 'application/json', 'User-Agent': 'Mozilla/5.0' },
  });
  if (!response.ok) throw new Error(`Data provider returned ${response.status}`);
  return response.json();
}

async function getFund(fund) {
  let entry = historyCache.get(fund.schemeCode);
  if (entry?.data && Date.now() - entry.fetchedAt < HOUR) {
    return { data: buildFundMetrics(fund, entry.data), stale: false };
  }
  if (!entry) {
    entry = {};
    historyCache.set(fund.schemeCode, entry);
  }
  if (!entry.pending) {
    entry.pending = (async () => {
      const now = new Date();
      const start = new Date(now);
      start.setUTCFullYear(start.getUTCFullYear() - 5);
      start.setUTCDate(start.getUTCDate() - 10);
      const query = new URLSearchParams({ startDate: start.toISOString().slice(0, 10), endDate: now.toISOString().slice(0, 10) });
      const payload = await fetchJson(`https://api.mfapi.in/mf/${fund.schemeCode}?${query}`);
      // Invalid/stale source data must not replace a good cache entry.
      if (!buildFundMetrics(fund, payload)) throw new Error('Scheme NAV unavailable');
      entry.data = payload;
      entry.fetchedAt = Date.now();
      return payload;
    })().finally(() => { entry.pending = null; });
  }
  try {
    return { data: buildFundMetrics(fund, await entry.pending), stale: false };
  } catch {
    if (entry.data && Date.now() - entry.fetchedAt < 24 * HOUR) {
      return { data: buildFundMetrics(fund, entry.data), stale: true };
    }
    return { data: null, stale: false };
  }
}

async function refreshAum() {
  const base = 'https://www.amfiindia.com/api/average-aum-schemewise';
  const query = 'strType=Categorywise&MF_ID=0';
  const years = await fetchJson(`${base}?${query}`);
  if (!Array.isArray(years.data)) throw new Error('AUM years unavailable');
  // The first published year/period is the latest in AMFI's own selector.
  for (const year of years.data.slice(0, 2)) {
    const periods = await fetchJson(`${base}?${query}&fyId=${encodeURIComponent(year.id)}`);
    const period = periods.data?.periods?.[0];
    if (!period) continue;
    const report = await fetchJson(`${base}?${query}&fyId=${encodeURIComponent(year.id)}&periodId=${encodeURIComponent(period.id)}`);
    const index = buildAumIndex(report);
    if (!index.size) continue;
    aumCache = { index, period: report.selectedPeriod || period.period, fetchedAt: Date.now() };
    return aumCache;
  }
  throw new Error('AUM report unavailable');
}

async function getAum() {
  if (aumCache && Date.now() - aumCache.fetchedAt < 24 * HOUR) return { ...aumCache, stale: false };
  if (!aumPending) aumPending = refreshAum().finally(() => { aumPending = null; });
  try {
    return { ...await aumPending, stale: false };
  } catch {
    if (aumCache && Date.now() - aumCache.fetchedAt < 7 * 24 * HOUR) return { ...aumCache, stale: true };
    return { index: new Map(), period: null, stale: false };
  }
}

async function getExploreFunds(catalog) {
  const aumPromise = getAum();
  // Limit concurrent upstream requests; visitors share cached NAV histories.
  const results = [];
  for (let offset = 0; offset < catalog.length; offset += 4) {
    results.push(...await Promise.all(catalog.slice(offset, offset + 4).map(getFund)));
  }
  const aum = await aumPromise;
  const funds = results.filter(result => result.data).map(result => ({
    ...result.data, averageAumCr: aum.index.get(result.data.schemeCode) ?? null,
  }));
  return {
    funds,
    aumPeriod: aum.period,
    stale: results.some(result => result.stale) || aum.stale,
    unavailableCount: results.filter(result => !result.data).length,
    checkedAt: new Date().toISOString(),
  };
}

module.exports = { getExploreFunds };
