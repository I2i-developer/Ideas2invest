const DAY = 86400000;

function parseNavDate(value) {
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value || '');
  if (!match) return null;
  const [, d, m, y] = match.map(Number);
  const timestamp = Date.UTC(y, m - 1, d);
  const date = new Date(timestamp);
  return date.getUTCDate() === d && date.getUTCMonth() === m - 1 && date.getUTCFullYear() === y ? timestamp : null;
}

function anniversary(timestamp, years) {
  const date = new Date(timestamp);
  const year = date.getUTCFullYear() - years;
  const month = date.getUTCMonth();
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  return Date.UTC(year, month, Math.min(date.getUTCDate(), lastDay));
}

function calculateReturns(history, latest) {
  const returns = {};
  for (const years of [1, 3, 5]) {
    const target = anniversary(latest.timestamp, years);
    // Use the last published NAV on/before the anniversary, allowing market holidays.
    const base = history.find(point => point.timestamp <= target);
    if (!base || target - base.timestamp > 7 * DAY) {
      returns[`${years}Y`] = null;
      continue;
    }
    const ratio = latest.nav / base.nav;
    const exponent = years === 1 ? 1 : 365 * DAY / (latest.timestamp - base.timestamp);
    returns[`${years}Y`] = (Math.pow(ratio, exponent) - 1) * 100;
  }
  return returns;
}

function buildFundMetrics(fund, payload, now = Date.now()) {
  const meta = payload?.meta;
  if (payload?.status !== 'SUCCESS' || !meta || !Array.isArray(payload.data)) return null;
  if (String(meta.scheme_code) !== fund.schemeCode || meta.isin_growth !== fund.isin) return null;
  if (meta.scheme_type !== 'Open Ended Schemes' || !meta.scheme_name || !meta.scheme_category) return null;
  if (/\bDirect\b|\bIDCW\b|\bDividend\b/i.test(meta.scheme_name)) return null;
  const history = payload.data.map(row => ({ timestamp: parseNavDate(row.date), nav: Number(row.nav) }))
    .filter(row => row.timestamp !== null && Number.isFinite(row.nav) && row.nav > 0)
    .sort((a, b) => b.timestamp - a.timestamp);
  const latest = history[0];
  if (!latest || now - latest.timestamp > 7 * DAY || latest.timestamp > now + DAY) return null;
  return {
    schemeCode: fund.schemeCode,
    category: fund.category,
    name: meta.scheme_name,
    logo: fund.logo,
    type: meta.scheme_category,
    nav: latest.nav,
    navDate: new Date(latest.timestamp).toISOString().slice(0, 10),
    returns: calculateReturns(history, latest),
  };
}

function buildAumIndex(payload) {
  const index = new Map();
  for (const group of Array.isArray(payload?.data) ? payload.data : []) {
    for (const scheme of group.schemes || []) {
      const aum = scheme.AverageAumForTheMonth;
      const domestic = aum?.ExcludingFundOfFundsDomesticButIncludingFundOfFundsOverseas;
      const fof = aum?.FundOfFundsDomestic;
      if (typeof domestic !== 'number' || typeof fof !== 'number') continue;
      const total = domestic + fof;
      if (!Number.isFinite(total) || domestic < 0 || fof < 0) continue;
      // AMFI reports rupees lakh; the table displays rupees crore.
      index.set(String(scheme.AMFI_Code), total / 100);
    }
  }
  return index;
}

module.exports = { parseNavDate, anniversary, calculateReturns, buildFundMetrics, buildAumIndex };
