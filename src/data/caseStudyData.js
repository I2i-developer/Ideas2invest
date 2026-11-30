import visibility from "@/config/siteFeatures.cjs";
const caseStudyData = {
    dollarInvestment: {
        title: "Case Study: How Dollar Investment via GIFT City Works",
        subTitle: "See how international investors benefit from investing in India using USD",
        scenarios: [
            {
                id: 1,
                title: "Meet John",
                description:
                    "John, a 40-year-old investor from the US, wants exposure to India’s fast-growing economy without opening accounts locally.",
                icon: "/assets/images/icons/profile.svg",
            },
            {
                id: 2,
                title: "Initial Investment",
                description:
                    "He invests $10,000 through a licensed GIFT City platform into a mix of Indian equities and mutual funds.",
                icon: "/assets/images/icons/investment.svg",
            },
            {
                id: 3,
                title: "Growth Opportunity",
                description:
                    "Over 5 years, India’s equity markets deliver strong returns, and John benefits from tax efficiencies offered via GIFT City.",
                icon: "/assets/images/icons/growth.svg",
                highlight: "High Growth Potential",
            },
            {
                id: 4,
                title: "Final Outcome",
                description:
                    "John’s portfolio grows to $16,500, showcasing the benefits of accessing India’s growth story directly in USD without currency conversion risks.",
                icon: "/assets/images/icons/outcome.svg",
                highlight: "Total Gain: 65%",
            },
        ],
    },
    nriServices: {
        title: "Case Study: How NRI Services Help You Invest in India",
        subTitle: "See how NRIs benefit from expert guidance, compliance, and investment solutions",
        scenarios: [
        {
            id: 1,
            title: "Meet Anika",
            description:
            "Anika, a 35-year-old NRI living in the UAE, wants to invest in India’s fast-growing financial markets while staying fully compliant with tax and regulatory requirements.",
            icon: "/assets/images/icons/profile.svg",
        },
        {
            id: 2,
            title: "Choosing the Right Service",
            description:
            visibility.pmsCopy("She selects Ideas2Invest’s NRI Services, including Gift City investment options, NRI taxation guidance, and information about portfolio management services.", "She selects Ideas2Invest\u2019s NRI Services, including Gift City investment options, NRI taxation guidance."),
            icon: "/assets/images/icons/investment.svg",
        },
        {
            id: 3,
            title: "Investment Growth",
            description:
            "Over 5 years, Anika’s portfolio in equities, mutual funds, and AIFs delivers consistent growth, benefiting from tax efficiencies and strategic allocation.",
            icon: "/assets/images/icons/growth.svg",
            highlight: "Optimized Returns & Compliance",
        },
        {
            id: 4,
            title: "Final Outcome",
            description:
            "Anika’s investments grow by 60%, demonstrating how NRIs can achieve wealth creation in India seamlessly with expert guidance and globally compliant structures.",
            icon: "/assets/images/icons/outcome.svg",
            highlight: "Total Gain: 60%",
        },
        ],
    },
    mutualFunds: {
        title: "Case Study: Mutual Fund Growth Journey",
        subTitle: "How Mutual Funds Help Build Wealth",
        scenarios: [
            {
                id: 1,
                title: "Meet Anjali – The Smart Saver",
                description:
                    "Anjali starts a SIP of ₹5,000 per month in an equity mutual fund with an expected annual return of 12%.",
                icon: "/assets/images/icons/saver.svg",
            },
            {
                id: 2,
                title: "After 10 Years",
                description:
                    "Her total investment of ₹6,00,000 grows to nearly ₹11,60,000 thanks to compounding and disciplined savings.",
                icon: "/assets/images/icons/time.svg",
            },
            {
                id: 3,
                title: "The Outcome",
                description:
                    "Mutual funds helped Anjali double her money while reducing risk through diversification, giving her a strong foundation for financial goals.",
                icon: "/assets/images/icons/outcome.svg",
            },
        ],
    },

    lifeInsurance: {
        title: "Case Study: Why Life Insurance Matters",
        subTitle: "Understand how life insurance secures your family’s future",
        scenarios: [
            {
                id: 1,
                title: "Meet Rajesh",
                description: "Rajesh, a 35-year-old IT professional, is the sole breadwinner of his family.",
                icon: "/assets/images/icons/profile.svg",
            },
            {
                id: 2,
                title: "The Plan",
                description: "He buys a ₹1 Crore term life insurance plan with a premium of ₹12,000 per year.",
                icon: "/assets/images/icons/plan.svg",
            },
            {
                id: 3,
                title: "Unexpected Event",
                description:
                    "Tragically, Rajesh passes away in an accident at age 42. His family loses their primary income source.",
                icon: "/assets/images/icons/event.svg",
            },
            {
                id: 4,
                title: "Outcome",
                description:
                    "The insurer pays ₹1 Crore to Rajesh’s family, ensuring financial stability, covering children’s education, and maintaining their lifestyle.",
                icon: "/assets/images/icons/outcome.svg",
                highlight: "Family Secured with ₹1 Crore Payout",
            },
        ],
    },

    healthInsurance: {
        title: "Case Study: Why Health Insurance Matters",
        subTitle: "See how having the right health cover can save you from financial stress",
        scenarios: [
            {
                id: 1,
                title: "Meet Priya",
                description:
                    "Priya, a 28-year-old IT professional, thought she was healthy and didn’t need health insurance.",
                icon: "/assets/images/icons/profile-female.svg",
            },
            {
                id: 2,
                title: "Unexpected Emergency",
                description:
                    "She suddenly faced an appendix surgery that cost ₹3,00,000 at a private hospital.",
                icon: "/assets/images/icons/hospital.svg",
            },
            {
                id: 3,
                title: "With vs Without Insurance",
                description:
                    "Without insurance, Priya would have had to pay from her savings. With a ₹10 lakh health insurance plan, her expenses were fully covered.",
                icon: "/assets/images/icons/insurance.svg",
                highlight: "₹3,00,000 Saved",
            },
            {
                id: 4,
                title: "Final Outcome",
                description:
                    "Instead of draining her emergency funds, Priya’s insurance allowed her to focus on recovery without financial stress.",
                icon: "/assets/images/icons/outcome.svg",
                highlight: "Peace of Mind Secured",
            },
        ],
    },

    generalInsurance: {
        title: "Case Study: Why General Insurance Matters",
        subTitle: "See how general insurance protects against unexpected financial shocks",
        scenarios: [
            {
                id: 1,
                title: "Meet Anjali",
                description: "Anjali, a 32-year-old marketing professional, owns a car and frequently travels for work.",
                icon: "/assets/images/icons/profile.svg",
            },
            {
                id: 2,
                title: "The Plan",
                description: "She purchases a comprehensive car insurance policy with add-ons like zero depreciation and roadside assistance.",
                icon: "/assets/images/icons/plan.svg",
            },
            {
                id: 3,
                title: "Unexpected Event",
                description:
                    "One night, Anjali’s car meets with an accident, resulting in major damages worth ₹4 lakhs. Thankfully, no one is injured.",
                icon: "/assets/images/icons/event.svg",
            },
            {
                id: 4,
                title: "Outcome",
                description:
                    "Her comprehensive policy covers the repair costs, saving Anjali from a huge financial burden. She only pays a small deductible while the insurer takes care of the rest.",
                icon: "/assets/images/icons/outcome.svg",
                highlight: "₹4 Lakh Repair Cost Covered by Insurance",
            },
        ],
    },

    pms: {
        title: "Case Study: How Portfolio Management Services (PMS) Work",
        subTitle: "See how investors benefit from professionally managed portfolios",
        scenarios: [
            {
                id: 1,
                title: "Meet Rajesh",
                description:
                    "Rajesh, a 45-year-old entrepreneur, has surplus wealth of ₹1 crore and wants his money to grow systematically with professional guidance.",
                icon: "/assets/images/icons/profile.svg",
            },
            {
                id: 2,
                title: "Initial Investment",
                description:
                    "He allocates ₹50 lakhs into a SEBI-registered PMS, which designs a customized equity and debt portfolio aligned with his moderate risk appetite.",
                icon: "/assets/images/icons/investment.svg",
            },
            {
                id: 3,
                title: "Active Management",
                description:
                    "The PMS manager actively monitors the market, rebalances Rajesh’s portfolio, and captures opportunities in high-growth sectors.",
                icon: "/assets/images/icons/growth.svg",
                highlight: "Expert-Driven Growth",
            },
            {
                id: 4,
                title: "Final Outcome",
                description:
                    "After 5 years, Rajesh’s PMS portfolio grows to ₹85 lakhs (from ₹50 lakhs), demonstrating the value of professional management, transparency, and strategic diversification.",
                icon: "/assets/images/icons/outcome.svg",
                highlight: "Total Gain: 70%",
            },
        ],
    },

    aif: {
        title: "Case Study: How Alternative Investment Funds (AIFs) Work",
        subTitle: "See how investors can diversify and achieve higher returns through AIFs",
        scenarios: [
            {
                id: 1,
                title: "Meet Rohan",
                description:
                    "Rohan, a 38-year-old high-net-worth professional in India, wants to diversify beyond traditional equity and debt investments.",
                icon: "/assets/images/icons/profile.svg",
            },
            {
                id: 2,
                title: "Initial Investment",
                description:
                    "He invests ₹50 lakhs in a Category II Private Equity AIF that focuses on high-growth mid-sized companies.",
                icon: "/assets/images/icons/investment.svg",
            },
            {
                id: 3,
                title: "Growth Opportunity",
                description:
                    "Over 4 years, the AIF’s portfolio companies expand rapidly, delivering strong returns through both capital appreciation and dividends.",
                icon: "/assets/images/icons/growth.svg",
                highlight: "Enhanced Diversification",
            },
            {
                id: 4,
                title: "Final Outcome",
                description:
                    "Rohan’s investment grows to ₹85 lakhs, showcasing the potential of AIFs in providing higher returns compared to traditional mutual funds and FDs.",
                icon: "/assets/images/icons/outcome.svg",
                highlight: "Total Gain: 70%",
            },
        ],
    },

    corporateFD: {
        title: "Case Study: How Corporate Fixed Deposits Work",
        subTitle: "See how investors can earn higher fixed returns with Corporate FDs compared to traditional bank deposits",
        scenarios: [
            {
                id: 1,
                title: "Meet Priya",
                description:
                    "Priya, a 35-year-old working professional, wants to invest a part of her savings for stable returns, but better than what her bank FD offers.",
                icon: "/assets/images/icons/profile.svg",
            },
            {
                id: 2,
                title: "Initial Investment",
                description:
                    "She invests ₹5,00,000 in a highly-rated Corporate FD with a tenure of 3 years, offering an annual interest rate of 8.5%.",
                icon: "/assets/images/icons/investment.svg",
            },
            {
                id: 3,
                title: "Growth Opportunity",
                description:
                    "Compared to her bank FD at 6.5%, the Corporate FD provides significantly higher interest income while still being fixed-return and relatively stable.",
                icon: "/assets/images/icons/growth.svg",
                highlight: "Better Interest Rates",
            },
            {
                id: 4,
                title: "Final Outcome",
                description:
                    "At the end of 3 years, Priya’s investment grows to ₹6,38,000 — giving her ₹88,000 more than what she would have earned in a regular bank FD.",
                icon: "/assets/images/icons/outcome.svg",
                highlight: "Extra Earnings: ₹88,000",
            },
        ],
    },

    nriInvestment: {
        title: "Case Study: How Dollar Investment via GIFT City Works",
        subTitle: "See how international investors benefit from investing in India using USD",
        scenarios: [
            {
                id: 1,
                title: "Meet Sarah",
                description:
                    "Sarah, a 35-year-old NRI living in Dubai, wants to diversify her portfolio by investing in India but prefers to keep her funds in USD.",
                icon: "/assets/images/icons/profile.svg",
            },
            {
                id: 2,
                title: "Initial Investment",
                description:
                    "She invests $20,000 through a registered GIFT City platform into Indian mutual funds and corporate bonds directly in USD.",
                icon: "/assets/images/icons/investment.svg",
            },
            {
                id: 3,
                title: "Growth Opportunity",
                description:
                    "Over the next 4 years, India’s markets perform strongly, and Sarah also enjoys GIFT City’s tax-efficient structure and reduced compliance hassle.",
                icon: "/assets/images/icons/growth.svg",
                highlight: "Tax & Compliance Benefits",
            },
            {
                id: 4,
                title: "Final Outcome",
                description:
                    "Her portfolio grows to $29,000, demonstrating how NRIs can access India’s growth story seamlessly while avoiding repeated currency conversions.",
                icon: "/assets/images/icons/outcome.svg",
                highlight: "Total Gain: 45%",
            },
        ],
    },

    nriTaxation: {
        title: "Case Study: Understanding NRI Taxation in India",
        subTitle: "See how taxation rules apply differently for NRIs compared to residents",
        scenarios: [
            {
                id: 1,
                title: "Meet Raj",
                description:
                    "Raj, an NRI living in Dubai, earns rental income from his apartment in Mumbai and also invests in Indian mutual funds.",
                icon: "/assets/images/icons/profile.svg",
            },
            {
                id: 2,
                title: "Rental Income",
                description:
                    "Raj earns ₹50,000 per month in rental income. This income is taxable in India, with 30% TDS deducted by the tenant before payment.",
                icon: "/assets/images/icons/rent.svg",
            },
            {
                id: 3,
                title: "Mutual Fund Investment",
                description:
                    "He invests ₹10 lakh in Indian mutual funds. When redeemed, capital gains tax applies at 20% (long-term) with indexation benefits.",
                icon: "/assets/images/icons/investment.svg",
                highlight: "Tax on Capital Gains",
            },
            {
                id: 4,
                title: "DTAA Relief",
                description:
                    "Since Raj also files taxes in Dubai (where income is tax-free), he benefits from India-UAE DTAA provisions, avoiding double taxation.",
                icon: "/assets/images/icons/dtaa.svg",
                highlight: "DTAA Advantage",
            },
            {
                id: 5,
                title: "Final Outcome",
                description:
                    "By filing his Indian ITR and claiming DTAA relief, Raj manages his tax liability effectively, ensuring compliance while optimizing returns.",
                icon: "/assets/images/icons/outcome.svg",
                highlight: "Optimized Tax Efficiency",
            },
        ],
    },

};

export default caseStudyData;