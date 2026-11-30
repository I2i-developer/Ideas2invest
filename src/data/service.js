import visibility from "@/config/siteFeatures.cjs";
const services = [
  {
    title: 'Mutual Funds',
    slug: 'mutual-funds',
    image: '/assets/images/services/2.jpg',
    description: 'Wide range of mutual fund services tailored to your goals.',
    subServices: [
      {
        title: 'SIP (Systematic Investment Plan)',
        slug: 'sip',
      },
      {
        title: 'ELSS (Tax Saving)',
        slug: 'elss-tax-saving',
      },
      {
        title: 'Empowering Women through Mutual Funds',
        slug: 'women-investors',
      },
      {
        title: 'Investment for Foreign Nationals',
        slug: 'foreign-investors',
      },
      {
        title: 'Retirement Income Through Mutual Funds',
        slug: 'retirement-income',
      },
      {
        title: 'Change Your Mutual Fund Distributor',
        slug: 'change-mutual-fund-distributor',
      },
    ],
  },
  {
    title: 'Specialized Investment Fund (SIF)',
    slug: 'services/specialized-investment-funds',
    image: '/assets/images/services/sif.webp',
    description: 'Explore specialised equity, debt, and hybrid strategies with greater portfolio flexibility.',
    isNew: true,
  },
  {
    title: 'Dollar Investment',
    slug: 'services/dollar-investment',
    image: '/assets/images/services/dollar.jpg',
    description: 'Invest globally and diversify your portfolio with dollar-denominated assets.',
  },
  {
    title: 'Life Insurance',
    slug: 'services/life-insurance',
    image: '/assets/images/services/life-insurance.jpg',
    description: 'Secure your family’s future with trusted life insurance.',
  },
  {
    title: 'Health Insurance',
    slug: 'services/health-insurance',
    image: '/assets/images/services/health-insurance.png',
    description: 'Stay protected with comprehensive health insurance plans.',
  },
  {
    title: 'General Insurance',
    slug: 'services/general-insurance',
    image: '/assets/images/services/general-insurance.jpeg',
    description: 'Protect your assets with general insurance policies.',
  },
  {
    title: 'Portfolio Management Services (PMS)',
    slug: 'services/portfolio-management',
    image: '/assets/images/services/pms.jpg',
    description: 'Expert-led investment management for high-net-worth individuals.',
  },
  {
    title: 'Alternative Investment Funds (AIF)',
    slug: 'services/alternative-investment-funds',
    image: '/assets/images/services/aif.jpg',
    description: 'Explore AIFs for diversified, high-growth opportunities.',
  },
  {
    title: 'Corporate Fixed Deposits',
    slug: 'services/corporate-fixed-deposits',
    image: '/assets/images/services/corporate-fd.avif',
    description: 'Fixed-income investments with competitive corporate FD rates.',
  },
]

export default services.filter(service => visibility.isPublicRoute("/" + service.slug))
