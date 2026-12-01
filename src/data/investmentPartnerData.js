import visibility from "@/config/siteFeatures.cjs";
const investmentPartnerData = {
  leftColumn: [
    {
      title: "Foreign Investment",
      description: "Expand globally with cross-border investment opportunities.",
      icon: "/assets/images/icons/foreign-xchange.png",
    },
    {
      title: "Mutual Funds",
      description: "Diversified investments managed by professionals for steady growth.",
      icon: "/assets/images/icons/mutual.png",
    },
    {
      title: "Insurance",
      description: "Reliable protection for health, life, and assets with comprehensive coverage.",
      icon: "/assets/images/icons/insurance.png",
    },
  ],
  rightColumn: [
    {
      title: "Bond Investments",
      description: "Secure income through fixed-interest investments with lower risk.",
      icon: "/assets/images/icons/bond.png",
    },
    {
      title: "Equity Mutual Funds",
      description: "Equity-oriented mutual fund options with transparent, compliant distribution support.",
      icon: "/assets/images/icons/equity.png",
    },
    {
      title: "Tax Information",
      description: "Understand product tax features and eligibility; consult a qualified tax professional about your circumstances.",
      icon: "/assets/images/icons/tax.png",
    },
  ],
  additionalItems: [
    {
      title: visibility.pmsCopy("PMS / AIF", "Alternative Investment Funds (AIF)"),
      description: "Product information for eligible investors, subject to the relevant terms and entry requirements.",
      icon: "/assets/images/icons/portfolio-mgmnt.png",
    },
    {
      title: "Investment Information",
      description: "Understand investment-product features, costs, risks and transaction processes.",
      icon: "/assets/images/icons/wealth.png",
    },
  ],
  centerImage: "assets/images/icons/cta4.svg",
};

export default investmentPartnerData;
