import visibility from "@/config/siteFeatures.cjs";
const serviceInfoData = {
    mutualFunds: {
        sectionTitle: "Everything You Need to Know About Mutual Funds",
        sectionSubTitle: "Mutual Funds",
        definition:
            "A mutual fund is a type of investment vehicle that pools money from multiple investors to invest in stocks, bonds, or other securities. It’s managed by professional fund managers, making it easy for investors to diversify with minimal effort.",
        advantages: [
            "Diversification of investments reduces risk",
            "Managed by professional fund managers",
            "Accessible with small investment amounts",
            "Liquidity – easy to redeem when needed",
        ],
        howToChoose:
            "Look at factors such as your financial goals, risk appetite, past performance of the fund, expense ratio, and the credibility of the fund house before making a decision.",
        waysToInvest: [
            {
                title: "Systematic Investment Plan (SIP)",
                desc: "Invest fixed amounts regularly, ensuring disciplined savings and wealth creation.",
            },
            {
                title: "Lump Sum Investment",
                desc: "Invest a one-time large amount for long-term growth, suitable for surplus funds.",
            },
        ],
        types: [
            {
                title: "Equity Funds",
                desc: "Invest mainly in stocks, offering high returns but with higher risks.",
            },
            {
                title: "Debt Funds",
                desc: "Invest in bonds and fixed-income securities, providing stable returns with lower risk.",
            },
            {
                title: "Hybrid Funds",
                desc: "Combine equity and debt, balancing risk and reward.",
            },
        ],
    },
    nriServices: {
        sectionTitle: "Comprehensive NRI Services in India",
        sectionSubTitle: "Tailored Financial & Investment Solutions for NRIs",
        definition:
            "Our NRI Services are designed to simplify financial management, taxation, and investments for Non-Resident Indians (NRIs) across the globe. Whether you are looking to invest in India through innovative platforms like GIFT City, manage your tax liabilities efficiently, or explore customized investment options, Ideas2Invest provides complete end-to-end solutions. With deep expertise in cross-border finance and compliance, we empower NRIs to seamlessly participate in India’s high-growth economy while ensuring regulatory ease, tax benefits, and transparent execution.",
        advantages: [
            "End-to-end financial solutions for NRIs under one platform",
            "Investment opportunities in equities, debt, mutual funds, and AIFs",
            "Specialized support for GIFT City-based dollar investments",
            "NRI taxation and compliance support",
            "Access to India’s top-performing mutual funds and fixed deposits",
            "Seamless repatriation of funds in compliance with FEMA guidelines",
            "Globally compliant, tax-efficient, and transparent processes",
        ],
        howToChoose:
            "NRIs should first identify their financial goals—whether wealth creation, tax efficiency, or retirement income. Based on these, they can select relevant services like Gift City investments for global participation, NRI taxation support for compliance, or customized investment avenues for long-term growth. Consult qualified tax and legal professionals about applicable Indian and cross-border requirements before investing.",
        waysToInvest: [
            {
                title: "Gift City Opportunities",
                desc: "Leverage India’s International Financial Services Centre (IFSC) at GIFT City to invest in equities, mutual funds, bonds, and AIFs directly in USD.",
            },
            {
                title: "NRI Taxation Support",
                desc: "Simplify your tax compliance with professional guidance on double taxation treaties, capital gains, and income repatriation.",
            },
            {
                title: "Tailored NRI Investments",
                desc: "Explore India-focused mutual funds, fixed deposits, and alternative assets curated to suit NRI investor needs.",
            },
        ],
        types: [
            {
                title: "Product Information",
                desc: visibility.pmsCopy("Information about mutual funds, deposits and eligible PMS/AIF products, with documentation support for NRI investors.", "Information about mutual funds, deposits and eligible AIF products, with documentation support for NRI investors."),
            },
            {
                title: "Taxation & Compliance",
                desc: "Dedicated taxation support including filing, exemptions, DTAA benefits, and regulatory compliance.",
            },
            {
                title: "Investment and Retirement Information",
                desc: "Product information covering investment features, withdrawal options, costs and risks. Consult qualified independent professionals about estate matters.",
            },
        ],
    },
    dollarInvestment: {
        sectionTitle: "Invest in India Through Dollar Investment via GIFT City",
        sectionSubTitle: "Foreign Investment in India",
        definition:
            "Dollar Investment via GIFT City enables foreign nationals and NRIs with no existing connection to India to participate in the rapidly growing Indian economy. Through the International Financial Services Centre (IFSC) at GIFT City, global investors can seamlessly invest in Indian assets—such as equities, debt, mutual funds, and Alternative Investment Funds (AIFs)—using US Dollars. This framework eliminates the need for complex local registrations and ensures full compliance under a globally recognized financial jurisdiction. With AIFs, investors gain exposure to India’s high-growth alternative asset classes including private equity, venture capital, real estate, and infrastructure. GIFT City provides a tax-efficient, transparent, and secure gateway for foreigners to invest in India’s growth story, benefiting from the country’s strong economic fundamentals, expanding consumer base, and robust regulatory environment.",
        advantages: [
            "Direct access to India’s high-growth economy",
            "Invest seamlessly in INR-denominated assets using USD",
            "Tax benefits and simplified compliance via GIFT City framework",
            "No need for prior residential or business connection to India",
            "Exclusive access to India’s Alternative Investment Funds (AIFs) through IFSC",
            "Globally recognized, regulated, and investor-friendly ecosystem",
        ],
        howToChoose:
            "Foreign investors should evaluate the asset class (equities, debt, mutual funds, or AIFs) that aligns with their risk profile, understand the regulatory framework under GIFT City IFSC, and select a licensed broker, distributor, or regulated platform offering compliant, transparent investment access.",
        waysToInvest: [
            {
                title: "Indian Equities",
                desc: "Participate in India’s stock market growth by investing in listed Indian companies through GIFT City platforms.",
            },
            {
                title: "Mutual Funds & ETFs",
                desc: "Access professionally managed Indian mutual funds and exchange-traded funds denominated in USD.",
            },
            {
                title: "Debt & Bonds",
                desc: "Invest in Indian corporate bonds, government securities, and fixed-income products via the IFSC framework.",
            },
            {
                title: "Alternative Investment Funds (AIFs)",
                desc: "Gain exposure to India’s private equity, venture capital, real estate, and infrastructure opportunities—structured and managed under SEBI-regulated AIF frameworks at GIFT City.",
            },
        ],
        types: [
            {
                title: "Equity Participation",
                desc: "Gain from India’s fast-growing equity markets across diverse sectors like IT, financials, and consumer goods.",
            },
            {
                title: "Fixed-Income Products",
                desc: "Secure stable returns with INR or USD-denominated bonds, debt funds, and deposits available under IFSC.",
            },
            {
                title: "Alternative Asset Classes (AIFs)",
                desc: "Diversify into high-potential AIF categories such as private equity, venture capital, hedge funds, real estate, and infrastructure-focused opportunities via GIFT City platforms.",
            },
        ],
    },

    lifeInsurance: {
        sectionTitle: "Everything You Need to Know About Life Insurance",
        sectionSubTitle: "Life Insurance",
        definition:
            "Life insurance is a financial contract between you and the insurance provider, where the insurer promises to pay a lump sum amount (sum assured) to your nominee in case of your untimely demise or after the maturity of the policy. It safeguards your family’s financial future, covers outstanding liabilities, and ensures your long-term goals like children’s education, retirement income, or wealth creation are not compromised. Life insurance also acts as a risk management tool that provides peace of mind and a financial safety net against life’s uncertainties.",
        advantages: [
            "Financial protection for your family and dependents",
            "Helps cover outstanding debts, loans, or liabilities",
            "Tax benefits under Section 80C and Section 10(10D)",
            "Acts as a long-term savings and wealth creation tool",
            "Peace of mind with guaranteed financial security",
        ],
        howToChoose:
            "When choosing a life insurance plan, evaluate your financial obligations, dependents’ needs, and long-term goals. Compare claim settlement ratios of insurers, ensure premiums are affordable, and look for additional riders such as accidental death or critical illness benefits. Choose the right type of policy — whether a term plan for pure protection, an endowment plan for savings plus cover, or a ULIP for investment-linked growth. Buying a policy early in life reduces premium costs and provides longer coverage.",
        waysToInvest: [
            {
                title: "Term Insurance",
                desc: "A pure protection plan that offers high coverage at low premiums, ensuring your family’s financial stability.",
            },
            {
                title: "Endowment Plans",
                desc: "Combines insurance with savings, providing maturity benefits along with life cover.",
            },
            {
                title: "Unit Linked Insurance Plans (ULIPs)",
                desc: "Links life insurance with market investments, offering both protection and growth potential.",
            },
        ],
        types: [
            {
                title: "Term Life Insurance",
                desc: "Pure protection plan that offers high coverage at low premium, with no maturity benefit.",
            },
            {
                title: "Endowment Plans",
                desc: "Insurance + savings plan with maturity benefit along with life coverage.",
            },
            {
                title: "ULIPs (Unit Linked Insurance Plans)",
                desc: "Insurance + investment option where part of your premium goes into funds of your choice.",
            },
            {
                title: "Whole Life Insurance",
                desc: "Coverage for your entire lifetime, often with cash value accumulation.",
            },
            {
                title: "Retirement/Pension Plans",
                desc: "Helps you build a retirement corpus while providing life cover.",
            },
            {
                title: "Money-Back Policy",
                desc: "Pays a percentage of the sum assured at regular intervals, along with life cover.",
            },
            {
                title: "Child Insurance Plans",
                desc: "Specifically designed to secure your child’s future education and financial needs.",
            },
        ],
    },

    healthInsurance: {
        sectionTitle: "Everything You Need to Know About Health Insurance",
        sectionSubTitle: "Health Insurance",
        definition:
            "Health Insurance is a financial safety net that covers medical expenses arising from illnesses, injuries, surgeries, or hospitalization. With rising healthcare costs in India, having a comprehensive health insurance policy ensures that you and your family receive quality medical treatment without draining your savings. Health insurance not only pays for hospital bills but also covers pre and post-hospitalization expenses, daycare procedures, ambulance charges, and sometimes even preventive health check-ups. In addition, health insurance policies often provide cashless hospitalization facilities through network hospitals, making healthcare access seamless during emergencies. By paying an annual premium, you safeguard your financial well-being against unexpected medical expenses and protect your family’s future.",
        advantages: [
            "Covers hospitalization and treatment costs",
            "Cashless treatment in network hospitals",
            "Tax benefits under Section 80D of the Income Tax Act",
            "Protects your savings from medical emergencies",
            "Option for family floater plans covering all members",
        ],
        howToChoose:
            "When choosing a health insurance policy, evaluate the coverage amount, network hospital list, claim settlement ratio of the insurer, waiting period for pre-existing conditions, and inclusion of critical illnesses. Also, consider add-ons like maternity cover, top-up policies, and preventive health check-up benefits to enhance your coverage.",
        waysToInvest: [
            {
                title: "Individual Health Insurance",
                desc: "Provides medical coverage for a single person, ideal for working professionals.",
            },
            {
                title: "Family Floater Plan",
                desc: "Covers the entire family under one plan with a shared sum insured.",
            },
            {
                title: "Critical Illness Insurance",
                desc: "Lump-sum payout on diagnosis of serious illnesses like cancer, heart attack, or stroke.",
            },
            {
                title: "Top-up & Super Top-up Plans",
                desc: "Additional coverage beyond your base health insurance at affordable premiums.",
            },
        ],
        types: [
            {
                title: "Hospitalization Cover",
                desc: "Pays for hospitalization expenses including room rent, medicines, and doctor fees.",
            },
            {
                title: "Daycare Procedures",
                desc: "Covers treatments that don’t require 24-hour hospitalization like cataract surgery.",
            },
            {
                title: "Maternity & Newborn Cover",
                desc: "Provides coverage for maternity expenses and medical care for newborns.",
            },
            {
                title: "Preventive Healthcare",
                desc: "Covers annual health check-ups, wellness programs, and vaccinations.",
            },
        ],
    },

    generalInsurance: {
        sectionTitle: "Everything You Need to Know About General Insurance",
        sectionSubTitle: "General Insurance",
        definition:
            "General insurance is a contract between you and the insurer that provides financial protection against unexpected risks other than life. It covers assets such as health, home, vehicle, travel, and business from losses caused by accidents, theft, natural disasters, or unforeseen events. Instead of offering a lump sum on maturity like life insurance, general insurance compensates for actual financial losses, giving you peace of mind and financial security against day-to-day risks.",
        advantages: [
            "Covers medical expenses, vehicle damages, property loss, and travel risks",
            "Protects valuable assets from natural disasters, theft, and accidents",
            "Offers financial support during emergencies without depleting savings",
            "Customizable plans for individuals, families, and businesses",
            "Tax benefits on certain general insurance policies (like health insurance)",
        ],
        howToChoose:
            "When selecting a general insurance policy, analyze the risks you want to cover such as health, motor, property, or travel. Compare policy inclusions, exclusions, and claim settlement ratios of insurers. Check whether the premium matches your budget and evaluate the coverage limits. For health insurance, look at hospital networks and cashless facilities. For motor insurance, consider add-ons like zero depreciation. Always read the terms carefully and choose policies that provide comprehensive protection without hidden clauses.",
        waysToInvest: [
            {
                title: "Health Insurance",
                desc: "Provides coverage for hospitalization, medical bills, and critical illnesses.",
            },
            {
                title: "Motor Insurance",
                desc: "Covers damages and losses to your vehicle and third-party liability.",
            },
            {
                title: "Home Insurance",
                desc: "Protects your house and belongings against theft, fire, or natural calamities.",
            },
            {
                title: "Travel Insurance",
                desc: "Covers trip cancellations, medical emergencies, and loss of baggage while traveling.",
            },
            {
                title: "Commercial Insurance",
                desc: "Safeguards businesses against financial risks, liabilities, and asset losses.",
            },
        ],
        types: [
            {
                title: "Health Insurance",
                desc: "Coverage for medical expenses, hospitalization, surgeries, and critical illnesses.",
            },
            {
                title: "Motor Insurance",
                desc: "Mandatory policy for vehicles, covering own damage and third-party liability.",
            },
            {
                title: "Home Insurance",
                desc: "Provides protection against fire, burglary, earthquakes, and other risks.",
            },
            {
                title: "Travel Insurance",
                desc: "Offers coverage for international/domestic trips against medical and travel-related risks.",
            },
            {
                title: "Personal Accident Insurance",
                desc: "Provides financial compensation in case of accidental death or disability.",
            },
            {
                title: "Commercial Insurance",
                desc: "Insurance designed for businesses to cover property, liability, and operational risks.",
            },
        ],
    },

    pms: {
        sectionTitle: "Everything You Need to Know About Portfolio Management Services (PMS)",
        sectionSubTitle: "Portfolio Management Services (PMS)",
        definition:
            "Portfolio Management Services (PMS) is a SEBI-regulated investment solution where a professional portfolio manager builds and manages a customised basket of securities held directly in your own Demat account. Unlike mutual funds that pool investors’ money, PMS mandates are tailored to your goals, risk profile, cash-flow needs, and tax situation—allowing concentrated or diversified strategies across market caps, sectors, and even multi-asset mixes. PMS comes in discretionary, non-discretionary, and advisory formats, offers transparent reporting with real-time visibility of holdings, and typically follows robust risk management and compliance frameworks. With a minimum ticket size of ₹50 lakh, PMS is best suited for HNIs seeking active, research-driven management, higher flexibility, and potential outperformance over a 3–5+ year horizon, while recognising that returns are market-linked and can be volatile.",
        advantages: [
            "Personalised portfolio aligned to your goals, time horizon, and risk profile",
            "Direct ownership of securities for transparency and potential tax efficiency",
            "Active management by experienced, SEBI-registered professionals with institutional research",
            "High flexibility: strategy tilts (growth/value/quality), market-cap mix, cash levels, and custom constraints",
            "Detailed performance, attribution, and risk reports with audited compliance",
            "Option to choose mandates (e.g., large-cap, mid/small-cap, thematic, or multi-asset) to match convictions",
        ],
        howToChoose:
            "Start by defining objectives (wealth compounding, income, legacy, or goal-based), your acceptable drawdown, and investment horizon. Evaluate the PMS provider’s track record across market cycles, team depth, investment philosophy, and risk controls (position sizing, sector caps, stop-loss/hedging rules). Scrutinise the fee model (fixed vs performance fee with high-water mark), operational readiness (reporting, tech stack, onboarding), and service quality. Ensure the strategy capacity is reasonable, disclosures are clear, and the mandate fits your liquidity and tax preferences. Finally, commit only the capital you can leave invested for at least 3–5 years.",
        waysToInvest: [
            {
                title: "Discretionary PMS",
                desc: "You delegate day-to-day decisions to the portfolio manager within a defined mandate for speed and discipline.",
            },
            {
                title: "Non-Discretionary PMS",
                desc: "The manager recommends trades; you approve executions—suited to investors who want tighter control.",
            },
            {
                title: "Advisory PMS",
                desc: "You receive research and model portfolios from the relevant registered portfolio manager while execution and custody remain with you or your broker.",
            },
        ],
        types: [
            {
                title: "Equity – Large/Flexi-Cap Growth",
                desc: "Core portfolios focused on quality businesses with durable earnings compounding and prudent risk.",
            },
            {
                title: "Equity – Mid & Small-Cap",
                desc: "Higher-alpha potential through emerging leaders; accepts higher volatility and longer holding periods.",
            },
            {
                title: "Value / Quality / Dividend",
                desc: "Factor-driven mandates prioritising valuation discipline, balance-sheet strength, and cash-flow payouts.",
            },
            {
                title: "Thematic & Sector-Focused",
                desc: "Conviction bets (e.g., financials, manufacturing, digital, energy transition) with clear entry/exit frameworks.",
            },
            {
                title: "Multi-Asset / Balanced",
                desc: "Blends equity, debt, and sometimes gold or REITs to smoothen drawdowns and optimise risk-adjusted returns.",
            },
            {
                title: "Debt / Income",
                desc: "Conservative mandates targeting capital preservation and steady income via high-quality fixed-income instruments.",
            },
        ],
    },

    aif: {
        sectionTitle: "Access Private Markets with Alternative Investment Funds (AIFs)",
        sectionSubTitle: "Alternative Investment Funds",
        definition:
            "Alternative Investment Funds (AIFs) are privately pooled investment vehicles regulated by SEBI that provide access to non-traditional asset classes and strategies—such as private equity, venture capital, real estate, infrastructure, hedge strategies, and impact investments. AIFs are professionally managed, often closed-ended structures designed for sophisticated investors (HNIs, family offices, and institutions) seeking diversification beyond listed equities and debt. These funds offer the potential for higher, uncorrelated returns but come with trade-offs such as longer lock-in periods, limited liquidity, and higher risk. AIFs are structured into Category I (economically or socially desirable sectors like startups and infrastructure), Category II (private equity, debt funds, and other funds not falling in I/III), and Category III (strategies that may use leverage and complex instruments). SEBI regulation ensures disclosure, governance, and investor protection while allowing managers the flexibility to pursue specialist strategies that aren’t available via mutual funds.",
        advantages: [
            "Access to exclusive, private-market opportunities not available in public markets",
            "Potential for higher risk-adjusted returns and low correlation with listed assets",
            "Professional, sector-specific fund management and institutional research support",
            "Ability to target niche strategies — startups, real estate, infrastructure, or hedge-style plays",
            "Structured governance and regulatory oversight under SEBI for transparency and investor protection",
        ],
        howToChoose:
            "Select an AIF by first clarifying your investment objective (growth, income, strategic exposure), investment horizon, and liquidity tolerance. Check the fund’s category (I/II/III) and ensure the strategy matches your risk appetite. Evaluate the fund manager’s track record, team experience, past fund performance across cycles, fee structure (management + performance/carried interest), and alignment of interests (GP commitment). Scrutinise legal documents—offering memorandum, redemption and exit terms, lock-in periods, and waterfall/priority of cash flows. Confirm minimum investment requirements and investor eligibility, understand tax implications, and ensure the fund offers adequate reporting and governance before committing capital.",
        waysToInvest: [
            {
                title: "Direct Subscription to AIFs",
                desc: "Invest directly in a fund during its subscription period by meeting the eligibility and minimum ticket requirements.",
            },
            {
                title: "Fund of Funds (FoF)",
                desc: "Gain diversified exposure to multiple AIF managers and strategies via a single vehicle that invests across several funds.",
            },
            {
                title: "Co-Investment Opportunities",
                desc: "Participate alongside the AIF on select transactions for concentrated exposure with potentially lower incremental fees.",
            },
            {
                title: "Secondary Market / Structured Exits",
                desc: "Where available, access liquidity through structured buyouts, secondary transactions, or listed exits of portfolio companies/REITs.",
            },
        ],
        types: [
            {
                title: "Category I AIF – Venture Capital & Growth Funds",
                desc: "Invests in startups, early-stage companies, SMEs, and high-growth opportunities that support economic development.",
            },
            {
                title: "Category II AIF – Private Equity & Debt Funds",
                desc: "Targets established companies, buyouts, growth capital, or credit strategies without leverage beyond prescribed limits.",
            },
            {
                title: "Category III AIF – Hedge & Alternative Strategies",
                desc: "Employs complex, often leveraged strategies such as long-short, arbitrage, and derivative overlays aimed at absolute returns.",
            },
            {
                title: "Real Estate & Infrastructure Funds",
                desc: "Pooled investment in commercial/residential real estate projects, REIT precursor strategies, or long-term infrastructure assets.",
            },
            {
                title: "Impact & ESG-Focused Funds",
                desc: "Targets investments that deliver measurable social or environmental impact alongside financial returns (renewables, social infrastructure).",
            },
            {
                title: "Fund of Funds (FoF)",
                desc: "Allocates across multiple AIFs or managers to achieve diversification, manager selection benefits, and risk smoothing.",
            },
        ],
    },

    corporateFD: {
        sectionTitle: "Everything You Need to Know About Corporate Fixed Deposits",
        sectionSubTitle: "Corporate Fixed Deposits (Corporate FDs)",
        definition:
            "Corporate Fixed Deposits are debt instruments issued directly by companies (commonly NBFCs, housing finance companies, or large corporates) to raise funds from the public or selected investors. They function like bank fixed deposits — you lend money to the issuer for a fixed tenure in return for a pre-agreed interest rate — but are issued by corporates instead of banks. Corporate FDs typically offer higher interest rates than bank FDs to compensate for increased credit risk. While they provide predictable cash flows and flexible payout options, they are not covered by the Deposit Insurance and Credit Guarantee Corporation (DICGC) protection that bank deposits enjoy, so the safety of principal and interest depends on the issuer’s credit quality and financial strength.",
        advantages: [
            "Higher interest rates than comparable bank FDs, improving fixed-income yield",
            "Flexible tenures and payout options (monthly/quarterly/annual/cumulative) to suit income needs",
            "Useful for diversification of fixed-income portion beyond banks and government securities",
            "Some issuers offer secured FDs (backed by collateral) which can reduce credit risk",
            "Simple documentation and nomination facility similar to traditional FDs",
        ],
        howToChoose:
            "When selecting a Corporate FD, prioritise issuer creditworthiness — check independent credit ratings (CRISIL, ICRA, CARE), recent financial statements, profitability, and leverage ratios. Prefer issuers with stable cash flows, strong promoters, and transparent disclosures. Compare effective yields (annualised rate, compounding frequency), premature withdrawal rules and penalties, tenure alignment with your liquidity needs, and whether the deposit is secured or unsecured. Understand tax treatment (interest is taxable and may attract TDS) and confirm the process for claims/repayment. Avoid over-concentrating in one issuer and consider laddering deposits across maturities and issuers to manage liquidity and reinvestment risk.",
        waysToInvest: [
            {
                title: "Directly via the Issuing Company",
                desc: "Subscribe through the company’s website, investor desk, or branch channels during an open offer — often the simplest route for retail investors.",
            },
            {
                title: "Through Authorised Distributors / Brokers",
                desc: "Purchase via permitted distributors, broker networks, or agent channels that distribute corporate FD offerings and can help with documentation.",
            },
            {
                title: "Online Marketplaces & NBFC Portals",
                desc: "Use NBFC or aggregator platforms that list corporate deposit offers, enabling easy comparison, online KYC, and payment.",
            },
            {
                title: "Via Demat/NCD Route (where applicable)",
                desc: "In some cases issuers provide NCDs or dematerialised instruments; buying through demat accounts helps with custody and secondary market visibility if tradable.",
            },
        ],
        types: [
            {
                title: "Cumulative Corporate FD",
                desc: "Interest compounds periodically and the entire principal plus accumulated interest is paid at maturity — ideal for growth-focused investors.",
            },
            {
                title: "Non-Cumulative Corporate FD",
                desc: "Interest is paid out at regular intervals (monthly/quarterly/annual) — suited for retirees or those needing steady income.",
            },
            {
                title: "Secured vs Unsecured Corporate FD",
                desc: "Secured deposits are backed by specific collateral or charge on assets (lower credit risk), while unsecured deposits rely solely on issuer’s balance sheet (higher risk, often higher yield).",
            },
            {
                title: "Senior Citizen FD",
                desc: "Many issuers offer special rates or benefits for senior citizens — check eligibility and rate uplift before investing.",
            },
            {
                title: "Floating-Rate Corporate FD",
                desc: "Interest rate may reset periodically according to a defined benchmark — useful when you expect rates to move and want dynamic yields.",
            },
            {
                title: "Short-Term / Long-Term Tenures",
                desc: "Tenures typically range from 1 to 5 years (short-term) to longer durations; choose based on liquidity needs and interest-rate outlook.",
            },
        ],
    },

    nriInvestment: {
        sectionTitle: "Investing in India: A Practical Guide for NRIs",
        sectionSubTitle: "Investments for Non-Resident Indians (NRIs)",
        definition:
            visibility.pmsCopy("Investments for NRIs (Non-Resident Indians) cover a wide range of financial products and structures that allow Indians living abroad to participate in India’s growth while managing currency, tax and repatriation needs. NRIs can invest through regulated routes under FEMA and RBI guidelines using specific account types (NRE, NRO, FCNR) and schemes such as the Portfolio Investment Scheme (PIS) for equities. Popular instruments include bank deposits, mutual funds, direct equity, government and corporate bonds, real estate (subject to restrictions), REITs, AIFs/PMS for eligible investors, and structured products. Each product differs in repatriability, taxability, liquidity and documentation requirements — so selecting the right combination depends on residency status, income source in India, long-term goals, and currency exposure preferences.", "Investments for NRIs (Non-Resident Indians) cover a wide range of financial products and structures that allow Indians living abroad to participate in India\u2019s growth while managing currency, tax and repatriation needs. NRIs can invest through regulated routes under FEMA and RBI guidelines using specific account types (NRE, NRO, FCNR) and schemes such as the Portfolio Investment Scheme (PIS) for equities. Popular instruments include bank deposits, mutual funds, direct equity, government and corporate bonds, real estate (subject to restrictions), REITs, AIFs for eligible investors, and structured products. Each product differs in repatriability, taxability, liquidity and documentation requirements \u2014 so selecting the right combination depends on residency status, income source in India, long-term goals, and currency exposure preferences."),
        advantages: [
            "Access to a fast-growing emerging market and diversified investment opportunities",
            "Flexible repatriation options via NRE/FCNR accounts for principal and/or returns (subject to rules)",
            "Choice of INR or foreign-currency denominated products to manage forex exposure",
            "Wide product set — deposits, mutual funds, equities (via PIS), bonds, REITs, AIFs and more",
            "Digital onboarding and global banking channels make remote account opening possible",
            "Ability to optimise tax through DTAA provisions and careful product/account selection (consult a qualified tax professional)",
        ],
        howToChoose:
            visibility.pmsCopy("Start by confirming your residential status for tax and regulatory purposes, then define your objectives: capital appreciation, income, repatriation or estate matters. Choose the right account (NRE for fully repatriable INR holdings, NRO for Indian-source income, FCNR to avoid forex risk) and pick instruments that match your horizon and liquidity needs. For equity exposure use the PIS route; for alternatives consider SEBI-regulated AIFs/PMS where eligible. Always check tax implications (TDS, capital gains rules), DTAA benefits with your country of residence, KYC requirements, and any repatriation limits. When in doubt, consult qualified cross-border tax and legal professionals or your bank’s NRI desk to assess applicable regulatory requirements and tax implications.", "Start by confirming your residential status for tax and regulatory purposes, then define your objectives: capital appreciation, income, repatriation or estate matters. Choose the right account (NRE for fully repatriable INR holdings, NRO for Indian-source income, FCNR to avoid forex risk) and pick instruments that match your horizon and liquidity needs. For equity exposure use the PIS route; for alternatives consider SEBI-regulated AIFs where eligible. Always check tax implications (TDS, capital gains rules), DTAA benefits with your country of residence, KYC requirements, and any repatriation limits. When in doubt, consult qualified cross-border tax and legal professionals or your bank’s NRI desk to assess applicable regulatory requirements and tax implications."),
        waysToInvest: [
            {
                title: "NRE / NRO / FCNR Bank Accounts & FDs",
                desc: "Park savings, earn interest and choose repatriability: NRE (repatriable, tax-free interest), NRO (Indian income, limited repatriation, taxable), FCNR (foreign currency deposits to avoid forex risk).",
            },
            {
                title: "Mutual Funds & ETFs",
                desc: "Invest in Indian mutual funds (equity, debt, hybrid) and ETFs. Repatriation of proceeds is possible via appropriate bank accounts—check scheme rules and KYC requirements.",
            },
            {
                title: "Direct Equity (via PIS)",
                desc: "Buy and hold Indian listed shares through the Portfolio Investment Scheme (PIS) route — suitable for NRIs seeking direct market exposure (subject to RBI/PIS rules).",
            },
            {
                title: "Bonds, Corporate Debt & Government Securities",
                desc: "Invest in government securities, corporate bonds, and NCDs (subject to eligibility) for predictable income and portfolio diversification.",
            },
            {
                title: "Real Estate, REITs & INVITs",
                desc: "Invest in residential/commercial property (subject to FEMA limits) or access real estate via REITs/INVITs for liquidity and professional management.",
            },
            {
                title: visibility.pmsCopy("Alternative Investments & PMS/AIFs", "Alternative Investments & AIFs"),
                desc: visibility.pmsCopy("Eligible NRIs can access private equity, venture capital, hedge strategies, or discretionary PMS/AIFs for higher-return, long-horizon allocations (minimum ticket sizes and eligibility apply).", "Eligible NRIs can access private equity, venture capital, hedge strategies, or AIFs for higher-return, long-horizon allocations (minimum ticket sizes and eligibility apply)."),
            },
        ],
        types: [
            {
                title: "Banking & Deposit Instruments (NRE/NRO/FCNR)",
                desc: "Basic building blocks for NRIs — differ by repatriability, tax treatment and currency denomination to suit cash management and safety needs.",
            },
            {
                title: "Market Investments (Mutual Funds, ETFs, Direct Equity)",
                desc: "Equity/debt mutual funds and ETFs offer pooled exposure; direct equity via PIS provides ownership of stocks with regulatory oversight.",
            },
            {
                title: "Fixed Income & Bonds",
                desc: "Corporate bonds, government securities and NBFC deposits provide income and diversification versus equities.",
            },
            {
                title: "Real Assets & Real Estate Vehicles",
                desc: "Direct property (with restrictions) or listed vehicles like REITs/INVITs that give exposure to commercial real estate with better liquidity.",
            },
            {
                title: visibility.pmsCopy("Alternatives (AIFs, PE/VC, PMS)", "Alternatives (AIFs, PE/VC)"),
                desc: "Private-market and manager-driven strategies for accredited or eligible NRIs seeking institutional-style exposure and potential alpha.",
            },
            {
                title: "Structured Products & Insurance-linked Solutions",
                desc: "Customized products for capital preservation, currency hedging, or estate matters — review complexity, costs and enforceability across jurisdictions.",
            },
        ],
    },

    nriTaxation: {
        sectionTitle: "Everything You Need to Know About NRI Taxation in India",
        sectionSubTitle: "NRI Taxation & Compliance",
        definition:
            "NRI Taxation covers the tax rules, reporting and repatriation norms that apply to Non-Resident Indians (NRIs) who earn or invest in India. Tax liability depends on an individual’s residential status under the Income Tax Act — NRIs are ordinarily taxable only on income that accrues or arises in India. Common taxable heads for NRIs include rental income, capital gains from sale of Indian assets, interest on NRO accounts/FDRs and dividends (subject to specific rules). NRIs must also comply with TDS (Tax Deducted at Source) provisions, claim relief under applicable Double Taxation Avoidance Agreements (DTAAs), and file Indian tax returns when required. Understanding account choice (NRE / NRO / FCNR), repatriation limits, and timely documentation is essential to optimise taxes and ensure regulatory compliance.",
        advantages: [
            "Clear framework under FEMA, RBI & Income Tax law that defines what income is taxable in India",
            "Repatriation options (NRE/FCNR) that can protect foreign-currency principal and simplify fund flows",
            "DTAA relief available for many jurisdictions — helps avoid double taxation on the same income",
            "Wide range of investment options with distinct tax treatment (NRE/FCNR tax-favoured for interest, mutual funds and equities with capital gains rules)",
            "Digital banking and streamlined KYC make remote tax compliance and filing easier for NRIs",
        ],
        howToChoose:
            "Start by determining your residential status for tax purposes and list your Indian-source incomes. Choose account types aligned to your goals — use NRE/FCNR for fully repatriable INR/foreign-currency holdings, and NRO for Indian-source income that may require local taxation. Select investment products that match your repatriation needs and tax appetite: for example, NRE FDs/FCNR for tax-efficient deposits, PIS route for direct equities, and mutual funds for diversified exposure. Check DTAA provisions with your country of residence to understand creditability and withholding implications. Finally, engage a cross-border qualified tax professional or your bank’s NRI desk to structure investments, claim refunds, and prepare accurate ITRs when necessary.",
        waysToInvest: [
            {
                title: "NRE / NRO / FCNR Bank Accounts & Fixed Deposits",
                desc: "Core accounts for NRIs — NRE (INR deposits, fully repatriable, interest generally tax-free), NRO (for Indian income, interest taxable), and FCNR (foreign-currency deposits to avoid forex risk).",
            },
            {
                title: "Mutual Funds & ETFs",
                desc: "Equity and debt mutual funds are accessible to NRIs (subject to KYC/PIS rules for some flows); pay attention to capital gains taxation and repatriation via bank accounts.",
            },
            {
                title: "Direct Equity (via Portfolio Investment Scheme - PIS)",
                desc: "Buy listed Indian stocks through the PIS route (RBI-regulated), enabling direct market exposure while complying with reporting and repatriation norms.",
            },
            {
                title: "Bonds, Corporate Debt & Government Securities",
                desc: "Invest in government securities, corporate bonds or NCDs (subject to eligibility) for predictable income—understand tax treatment and any withholding requirements.",
            },
            {
                title: "Real Estate, REITs & INVITs",
                desc: "Direct property investment (with certain FEMA restrictions) or listed real-estate vehicles like REITs/INVITs for liquidity and professional management; capital gains and rental income are taxable in India.",
            },
            {
                title: visibility.pmsCopy("Alternatives (PMS, AIFs, Private Equity)", "Alternatives (AIFs, Private Equity)"),
                desc: visibility.pmsCopy("Eligible NRIs (subject to minimums and investor criteria) can access AIFs, PMS or private equity for institutional-style exposure — these carry specific tax and lock-in considerations.", "Eligible NRIs (subject to minimums and investor criteria) can access AIFs, or private equity for institutional-style exposure \u2014 these carry specific tax and lock-in considerations."),
            },
        ],
        types: [
            {
                title: "Tax on Interest & Deposits",
                desc: "Interest from NRO accounts is taxable in India and may attract TDS; interest on NRE/FCNR deposits is typically tax-exempt in India for NRIs.",
            },
            {
                title: "Capital Gains Tax",
                desc: "Capital gains from listed securities, mutual funds and property are taxed in India — short-term and long-term rates differ and some exemptions/indexation apply for property.",
            },
            {
                title: "Dividend & Other Income",
                desc: "Dividends, rental income and business income sourced in India are taxable; TDS may be applicable at source with possible DTAA relief.",
            },
            {
                title: "Withholding & TDS Mechanisms",
                desc: "Many payments to NRIs (interest, dividends, sale proceeds) are subject to TDS; NRIs should track TDS certificates and claim refunds via ITR if over-deducted.",
            },
            {
                title: "Repatriation Rules",
                desc: "Manage repatriation using NRE/FCNR accounts for free movement of funds; NRO repatriation has prescribed limits and documentation requirements.",
            },
            {
                title: "DTAA & Foreign Tax Credits",
                desc: "Where India has DTAA with an NRI’s country of residence, the taxpayer can claim tax credits or reduced rates — always preserve documentation and residency proofs to claim benefits.",
            },
        ],
    },

};

export default serviceInfoData;
