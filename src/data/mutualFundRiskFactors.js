// Based on the supplied risk disclosure. Regulatory references checked 4 December 2026.
export const mutualFundRiskFactors = [
  {
    id: 'market-risk',
    heading: '1. Market risk and loss of capital',
    paragraphs: [
      'Mutual fund returns depend on the markets in which the scheme invests. No return is promised, and your capital is at risk. The value of your investment can fall, and you may receive less than you invested.',
    ],
    items: [
      ['Market volatility', 'Prices of shares, bonds and other securities move every day, sometimes sharply. The scheme’s Net Asset Value (NAV) moves with them.'],
      ['Force majeure events', 'Natural disasters, pandemics, war, technical breakdowns and other events beyond anyone’s control can disrupt markets and affect your investment.'],
      ['Political and economic changes', 'Changes in government policy, taxation, regulation, interest rates, inflation, currency movements or global conditions can affect a scheme’s value.'],
      ['Default by an issuer', 'A company or institution whose securities the scheme holds may fail to pay interest or repay the money on time.'],
      ['Bankruptcy or insolvency', 'If an issuer becomes bankrupt or insolvent, the scheme may recover only part of the money, after a long delay, or nothing at all.'],
    ],
    subsections: [
      {
        heading: 'Segregated portfolios (side-pocketing)',
        paragraphs: [
          'If a debt or money market instrument held by a scheme suffers an eligible credit event, such as a rating downgrade to below investment grade, the Asset Management Company (AMC) may separate it from the rest of the scheme. This separate part is called a segregated portfolio. Creation is subject to applicable SEBI requirements, enabling scheme provisions and trustee approval.',
          'If a segregated portfolio is created:',
        ],
        items: [
          'Existing investors on the day of the credit event are allotted the same number of units in the segregated portfolio as they hold in the main portfolio.',
          'You cannot redeem units of the segregated portfolio with the fund, and no new investment is accepted in it.',
          'The AMC must enable listing of these units on a recognised stock exchange within 10 business days of creating the segregated portfolio. Listing does not guarantee a buyer or a favourable price.',
          'Money recovered from the issuer is distributed to the unitholders of the segregated portfolio. Recovery can take a long time and may be partial or nil.',
          'While trustee approval is awaited, subscriptions and redemptions in the scheme are suspended. Under this process, the approval period cannot exceed one business day from the day of the credit event.',
        ],
      },
    ],
  },
  {
    id: 'redemption-restrictions',
    heading: '2. Restriction or suspension of redemption',
    paragraphs: [
      'You may not always be able to withdraw your money when you want to. In exceptional circumstances, an AMC can restrict redemptions under the applicable SEBI framework. These circumstances include:',
    ],
    items: [
      ['A market-wide liquidity crisis', 'The market as a whole becomes illiquid, affecting almost all securities.'],
      ['Market failures or exchange closures', 'Unexpected political, economic, military, monetary or other emergencies disrupt exchanges or normal transactions.'],
      ['Exceptional operational problems', 'Force majeure or reasonably unpredictable technical failures, such as a blackout, occur despite appropriate diligence and disaster recovery systems.'],
    ],
    subsections: [
      {
        heading: 'Limits on these exceptional restrictions',
        items: [
          'A restriction needs specific approval from the AMC’s Board and the trustees, and SEBI must be informed immediately.',
          'It cannot last more than 10 working days in any period of 90 calendar days.',
          'Redemption requests up to ₹2 lakh are not subject to this restriction. For larger requests, the first ₹2 lakh must be redeemed without this restriction; the restriction applies to the remaining amount.',
          'It cannot be used as a routine liquidity-management tool, or because a particular security has become illiquid due to a poor investment decision.',
        ],
        after: 'These limits concern the exceptional redemption-restriction framework described here. They do not remove a scheme’s lock-in, maturity conditions or the separate consequences of segregation or winding up. Consider your need for access to money at short notice before investing.',
      },
    ],
  },
  {
    id: 'new-fund-offers',
    heading: '3. Risks of investing in a New Fund Offer (NFO)',
    paragraphs: [
      'A New Fund Offer is the first offer of units in a new scheme. A new scheme has no performance record of its own, so read its Scheme Information Document (SID) and Key Information Memorandum (KIM) carefully.',
      'Where units are listed on a stock exchange, as with close-ended schemes and Exchange Traded Funds (ETFs), the following risks also apply:',
    ],
    items: [
      ['Price volatility risk', 'The exchange price of units can fluctuate and may be higher or lower than the NAV. You could receive less than you invested.'],
      ['Liquidity risk', 'There may be few buyers. You may not be able to sell when you want, in the quantity you want, or at a price close to the NAV. In a close-ended scheme, you usually cannot redeem with the fund before maturity.'],
      ['Delisting risk', 'If units are delisted from the stock exchange, you will no longer be able to trade them on that exchange.'],
    ],
  },
  {
    id: 'scheme-winding-up',
    heading: '4. Winding up of a scheme',
    paragraphs: [
      'A scheme can be closed down, or wound up, before you expected to exit. Illiquid portfolio instruments, unusually high redemption requests or unforeseen market events can contribute to circumstances that lead to winding up.',
      'Under SEBI’s Mutual Funds Regulations, a scheme is wound up if:',
    ],
    items: [
      'An event occurs which, in the trustees’ opinion, requires the scheme to be wound up.',
      '75% of the scheme’s unitholders pass a resolution for its winding up.',
      'SEBI directs winding up in the interest of unitholders.',
    ],
    subsections: [
      {
        heading: 'Notice and unitholder consent',
        paragraphs: [
          'A close-ended scheme is also wound up when its fixed term expires, unless it is rolled over in accordance with applicable requirements.',
          'For winding up under the circumstances above, the trustees must give notice of the circumstances within one day to SEBI and in the prescribed newspapers. Where the decision is based on the trustees’ own opinion, they must obtain consent by a simple majority of unitholders participating in the vote, on the basis of one vote per unit, and publish the result within 45 calendar days of the notice. If consent is not obtained, the scheme reopens for business from the second business day following publication of the voting result.',
        ],
      },
      {
        heading: 'What winding up means for you',
        items: [
          'From publication of the newspaper notice, the scheme ceases business activities and stops creating, cancelling, issuing or redeeming units. You cannot buy or redeem units with the fund.',
          'Units of the scheme under winding up must be listed on a recognised stock exchange. Trading depends on buyers being available, and the exchange price may be below the NAV.',
          'The scheme’s assets are realised and its liabilities are paid first. After providing for winding-up expenses, the balance is paid to unitholders in proportion to their holdings.',
          'Payments can take time, may be made in instalments and may be less than the amount you invested.',
        ],
      },
    ],
  },
];
