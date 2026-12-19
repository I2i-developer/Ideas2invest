// Curated Regular Growth scheme identities, checked against AMFI on 19 December 2026.
// Prices, AUM and returns are fetched/calculated by /api/explore-funds, never stored here.
// Renamed schemes use current identities; discontinued TRUSTMF Banking & PSU is excluded.
// Edelweiss Money Market is the documented successor to its former Corporate Bond scheme.
export const fundCategories = [
  {
    "id": "large_cap",
    "name": "Large & Mid Cap Funds",
    "icon": "/assets/images/icons/large-mid-cap-artwork.webp"
  },
  {
    "id": "mid_cap",
    "name": "Mid Cap Funds",
    "icon": "/assets/images/icons/mid-cap-artwork.webp"
  },
  {
    "id": "small_cap",
    "name": "Small Cap Funds",
    "icon": "/assets/images/icons/small-cap-artwork.webp"
  },
  {
    "id": "hybrid",
    "name": "Hybrid Funds",
    "icon": "/assets/images/icons/hybrid-artwork.webp"
  },
  {
    "id": "tax_saving",
    "name": "Tax Saving (ELSS) Funds",
    "icon": "/assets/images/icons/tax-saving.png"
  },
  {
    "id": "debt_funds",
    "name": "Debt Funds",
    "icon": "/assets/images/icons/debt-funds.png"
  },
  {
    "id": "thematic",
    "name": "Thematic Funds",
    "icon": "/assets/images/icons/thematic-funds.svg"
  }
];

export const mutualFunds = [
  {
    "schemeCode": "152232",
    "isin": "INF247L01BV9",
    "category": "small_cap",
    "name": "Motilal Oswal Small Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/motilal.svg"
  },
  {
    "schemeCode": "145139",
    "isin": "INF205K011T7",
    "category": "small_cap",
    "name": "Invesco India Small Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/invesco.svg"
  },
  {
    "schemeCode": "151034",
    "isin": "INF917K01254",
    "category": "mid_cap",
    "name": "HSBC Midcap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/hsbc.svg"
  },
  {
    "schemeCode": "147944",
    "isin": "INF194KB1AJ8",
    "category": "small_cap",
    "name": "BANDHAN Small Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/bandhan.svg"
  },
  {
    "schemeCode": "152940",
    "isin": "INF0GCD01776",
    "category": "small_cap",
    "name": "TRUSTMF SMALL CAP FUND - Regular Plan - Growth",
    "logo": "/assets/images/icons/trust_mutual_fund.svg"
  },
  {
    "schemeCode": "105989",
    "isin": "INF740K01797",
    "category": "small_cap",
    "name": "DSP Small Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/dsp.svg"
  },
  {
    "schemeCode": "147701",
    "isin": "INF247L01965",
    "category": "large_cap",
    "name": "Motilal Oswal Large and Midcap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/motilal.svg"
  },
  {
    "schemeCode": "106144",
    "isin": "INF205K01247",
    "category": "large_cap",
    "name": "Invesco India Large & Mid Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/invesco.svg"
  },
  {
    "schemeCode": "146771",
    "isin": "INF336L01NY9",
    "category": "large_cap",
    "name": "HSBC Large & Mid Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/hsbc.svg"
  },
  {
    "schemeCode": "104513",
    "isin": "INF966L01341",
    "category": "large_cap",
    "name": "Quant Large & Mid Cap Fund - Regular Plan - Growth Option",
    "logo": "/assets/images/icons/quant.svg"
  },
  {
    "schemeCode": "140172",
    "isin": "INF843K01047",
    "category": "large_cap",
    "name": "Edelweiss Large & Mid Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/Edelwise.svg"
  },
  {
    "schemeCode": "108596",
    "isin": "INF194K01524",
    "category": "large_cap",
    "name": "Bandhan Large & Mid Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/bandhan.svg"
  },
  {
    "schemeCode": "151133",
    "isin": "INF917K01QC7",
    "category": "small_cap",
    "name": "HSBC Small Cap Fund",
    "logo": "/assets/images/icons/hsbc.svg"
  },
  {
    "schemeCode": "150812",
    "isin": "INF192K01MS2",
    "category": "mid_cap",
    "name": "JM Mid Cap Fund - Regular Plan - Growth Option",
    "logo": "/assets/images/icons/jmfinance.svg"
  },
  {
    "schemeCode": "105503",
    "isin": "INF205K01BC9",
    "category": "mid_cap",
    "name": "Invesco India Mid Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/invesco.svg"
  },
  {
    "schemeCode": "140225",
    "isin": "INF843K01013",
    "category": "mid_cap",
    "name": "Edelweiss Mid Cap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/Edelwise.svg"
  },
  {
    "schemeCode": "104481",
    "isin": "INF740K01128",
    "category": "mid_cap",
    "name": "DSP Midcap Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/dsp.svg"
  },
  {
    "schemeCode": "133385",
    "isin": "INF247L01544",
    "category": "tax_saving",
    "name": "Motilal Oswal ELSS Tax Saver Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/motilal.svg"
  },
  {
    "schemeCode": "104636",
    "isin": "INF205K01270",
    "category": "tax_saving",
    "name": "Invesco India ELSS Tax Saver Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/invesco.svg"
  },
  {
    "schemeCode": "104772",
    "isin": "INF740K01185",
    "category": "tax_saving",
    "name": "DSP ELSS Tax Saver Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/dsp.svg"
  },
  {
    "schemeCode": "151076",
    "isin": "INF677K01064",
    "category": "tax_saving",
    "name": "HSBC ELSS Tax saver Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/hsbc.svg"
  },
  {
    "schemeCode": "100175",
    "isin": "INF966L01135",
    "category": "tax_saving",
    "name": "Quant ELSS Tax Saver Fund - Regular Plan - Growth Option",
    "logo": "/assets/images/icons/quant.svg"
  },
  {
    "schemeCode": "111569",
    "isin": "INF194K01292",
    "category": "tax_saving",
    "name": "BANDHAN ELSS - Tax Saver Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/bandhan.svg"
  },
  {
    "schemeCode": "144644",
    "isin": "INF740KA1JX0",
    "category": "debt_funds",
    "name": "DSP Corporate Bond Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/dsp.svg"
  },
  {
    "schemeCode": "150992",
    "isin": "INF917K01AH0",
    "category": "debt_funds",
    "name": "HSBC Corporate Bond Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/hsbc.svg"
  },
  {
    "schemeCode": "108632",
    "isin": "INF194K01FU8",
    "category": "debt_funds",
    "name": "BANDHAN ULTRA SHORT TO SHORT TERM FUND - Regular Plan - Growth",
    "logo": "/assets/images/icons/bandhan.svg"
  },
  {
    "schemeCode": "105185",
    "isin": "INF205K01UN6",
    "category": "debt_funds",
    "name": "Invesco India Short Term Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/invesco.svg"
  },
  {
    "schemeCode": "140229",
    "isin": "INF843K01344",
    "category": "debt_funds",
    "name": "Edelweiss Money Market Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/Edelwise.svg"
  },
  {
    "schemeCode": "152758",
    "isin": "INF205KA1874",
    "category": "thematic",
    "name": "Invesco India Manufacturing Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/invesco.svg"
  },
  {
    "schemeCode": "151913",
    "isin": "INF966L01CN9",
    "category": "thematic",
    "name": "quant Manufacturing Fund - Regular Plan - Growth Option",
    "logo": "/assets/images/icons/quant.svg"
  },
  {
    "schemeCode": "151144",
    "isin": "INF917K01RF8",
    "category": "thematic",
    "name": "HSBC Business Cycles Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/hsbc.svg"
  },
  {
    "schemeCode": "152724",
    "isin": "INF754K01SW8",
    "category": "thematic",
    "name": "Edelweiss Business Cycle Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/Edelwise.svg"
  },
  {
    "schemeCode": "153256",
    "isin": "INF247L01EM2",
    "category": "thematic",
    "name": "Motilal Oswal Innovation Opportunities Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/motilal.svg"
  },
  {
    "schemeCode": "102434",
    "isin": "INF740K01151",
    "category": "thematic",
    "name": "DSP India T.I.G.E.R. Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/dsp.svg"
  },
  {
    "schemeCode": "100081",
    "isin": "INF740K01318",
    "category": "hybrid",
    "name": "DSP Aggressive Hybrid Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/dsp.svg"
  },
  {
    "schemeCode": "143536",
    "isin": "INF205K011Q3",
    "category": "hybrid",
    "name": "Invesco India Aggressive Hybrid Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/invesco.svg"
  },
  {
    "schemeCode": "151120",
    "isin": "INF917K01LB0",
    "category": "hybrid",
    "name": "HSBC Aggressive Hybrid Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/hsbc.svg"
  },
  {
    "schemeCode": "101070",
    "isin": "INF966L01267",
    "category": "hybrid",
    "name": "Quant Aggressive Hybrid Fund - Regular Plan - Growth Option",
    "logo": "/assets/images/icons/quant.svg"
  },
  {
    "schemeCode": "112108",
    "isin": "INF754K01202",
    "category": "hybrid",
    "name": "Edelweiss Aggressive Hybrid Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/Edelwise.svg"
  },
  {
    "schemeCode": "139870",
    "isin": "INF247L01585",
    "category": "hybrid",
    "name": "Motilal Oswal Balanced Advantage Fund - Regular Plan - Growth",
    "logo": "/assets/images/icons/motilal.svg"
  },
  {
    "schemeCode": "101065",
    "isin": "INF966L01176",
    "category": "mid_cap",
    "name": "Quant Mid Cap Fund - Regular Plan - Growth Option",
    "logo": "/assets/images/icons/quant.svg"
  },
  {
    "schemeCode": "150542",
    "isin": "INF192K01MM5",
    "category": "debt_funds",
    "name": "JM Short Term Fund - Regular Plan - Growth Option",
    "logo": "/assets/images/icons/jmfinance.svg"
  }
];
