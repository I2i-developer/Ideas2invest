// Scheme codes, Regular Growth plans and ISINs verified against AMFI's open-ended
// NAV report on 19 December 2026: https://portal.amfiindia.com/spages/NAVOpen.txt
// NAVs and current scheme names are fetched from MFAPI; none are hardcoded here.
const tickerFunds = [
  { schemeCode: '105875', fundHouse: 'DSP Mutual Fund', isin: 'INF740K01037', logo: '/assets/images/icons/dsp.svg' },
  { schemeCode: '129048', fundHouse: 'Motilal Oswal Mutual Fund', isin: 'INF247L01478', logo: '/assets/images/icons/motilal.svg' },
  { schemeCode: '149766', fundHouse: 'Invesco Mutual Fund', isin: 'INF205KA1460', logo: '/assets/images/icons/invesco.svg' },
  { schemeCode: '152582', fundHouse: 'Trust Mutual Fund', isin: 'INF0GCD01719', logo: '/assets/images/icons/trust_mutual_fund.svg' },
  { schemeCode: '154785', fundHouse: 'Carnelian Mutual Fund', isin: 'INF30CN01129', logo: '/assets/images/mutual-logos/carnelian mf.svg' },
  { schemeCode: '109830', fundHouse: 'quant Mutual Fund', isin: 'INF966L01457', logo: '/assets/images/icons/quant.svg' },
  { schemeCode: '140355', fundHouse: 'Edelweiss Mutual Fund', isin: 'INF843K01KN5', logo: '/assets/images/icons/Edelwise.svg' },
  { schemeCode: '109522', fundHouse: 'JM Financial Mutual Fund', isin: 'INF192K01635', logo: '/assets/images/icons/jmfinance.svg' },
  { schemeCode: '102252', fundHouse: 'HSBC Mutual Fund', isin: 'INF336L01AF5', logo: '/assets/images/icons/hsbc.svg' },
  { schemeCode: '150347', fundHouse: 'WhiteOak Capital Mutual Fund', isin: 'INF03VN01506', logo: null },
  { schemeCode: '108594', fundHouse: 'Bandhan Mutual Fund', isin: 'INF194K01391', logo: '/assets/images/icons/bandhan.svg' },
  { schemeCode: '122640', fundHouse: 'PPFAS Mutual Fund', isin: 'INF879O01019', logo: '/assets/images/icons/ppfas.svg' },
  { schemeCode: '151414', fundHouse: 'Mirae Asset Mutual Fund', isin: 'INF769K01JG8', logo: '/assets/images/icons/mirae.svg' },
];

function parseFundQuote(fund, payload, now = Date.now()) {
  const meta = payload?.meta;
  const latest = payload?.data?.[0];
  if (payload?.status !== 'SUCCESS' || !meta || !latest) return null;
  if (String(meta.scheme_code) !== fund.schemeCode || meta.isin_growth !== fund.isin) return null;
  if (meta.fund_house?.toLowerCase() !== fund.fundHouse.toLowerCase()) return null;
  if (meta.scheme_type !== 'Open Ended Schemes') return null;
  if (!/equity scheme/i.test(meta.scheme_category || '')) return null;
  if (!/regular/i.test(meta.scheme_name || '') || !/growth/i.test(meta.scheme_name || '')) return null;
  if (/index|\betf\b|fund of funds/i.test(`${meta.scheme_name} ${meta.scheme_category}`)) return null;

  const nav = Number(latest.nav);
  const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(latest.date || '');
  if (!Number.isFinite(nav) || nav <= 0 || !match) return null;
  const [, day, month, year] = match.map(Number);
  const timestamp = Date.UTC(year, month - 1, day);
  const date = new Date(timestamp);
  if (date.getUTCDate() !== day || date.getUTCMonth() !== month - 1 || date.getUTCFullYear() !== year) return null;
  // Exclude discontinued/stale schemes while allowing weekends and market holidays.
  const dayMs = 24 * 60 * 60 * 1000;
  if (now - timestamp > 7 * dayMs || timestamp > now + dayMs) return null;

  return { schemeCode: fund.schemeCode, name: meta.scheme_name, logo: fund.logo, nav, date: latest.date };
}

module.exports = { tickerFunds, parseFundQuote };
