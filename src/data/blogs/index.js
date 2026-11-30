import visibility from "@/config/siteFeatures.cjs";
import { blog as mutualFundBasics } from "./mutual-fund-basics";
import { blog as mutualFundTypes } from "./mutual-fund-types";
import { blog as FourSmartWaysToMaximizeSIPReturns} from "./4-smart-ways-maximize-sip"
import { blog as savingsVsInvestment } from "./saving-vs-investment";
import { blog as wayToWealthInvestingRules } from "./way-to-wealth-investing-rules";
import { blog as magicOfCompounding } from "./magic-of-compounding";
import { blog as preservingWealthZeroReturnMarket } from "./preserving-wealth-zero-return-market";
import { blog as activeVsPassiveFunds } from "./active-vs-passive-funds";
import { blog as goalBasedFinancialPlanning } from "./goal-based-financial-planning";
import { blog as sipParadoxMarketPanicStrategy } from "./sip-paradox-market-panic-strategy";
import { blog as smartWaysToSaveTaxAndBuildWealth } from "./smart-ways-to-save-tax-and-build-wealth";
import { blog as truthAboutIndiaRealInflationRate } from "./truth-about-india-real-inflation-rate";
import { blog as emiDebtTrapLifestyleInflation } from "./emi-debt-trap-lifestyle-inflation";
import { blog as psychologyOfInvestingClearMindWealth } from "./psychology-of-investing-clear-mind-wealth";
import { blog as smartAssetAllocation } from "./smart-asset-allocation";
import { blog as whyDiyInvestingCouldCostYouLakhs } from "./why-diy-investing-could-cost-you-lakhs";
import { blog as emergencyFundsLiquidityWealthSecurity } from "./emergency-funds-liquidity-wealth-security";
import { blog as costOfDelayInInvestmentsCompounding } from "./cost-of-delay-in-investments-compounding";
import { blog as threeMostExpensiveFinancialMistakes } from "./3-most-expensive-financial-mistakes";
import { blog as whyIndianFamiliesShouldChooseMutualFunds } from "./why-indian-families-should-choose-mutual-funds";
import { blog as capitalProtectionGrowYourWealthWhileStayingSafe } from "./capital-protection-grow-your-wealth-while-staying-safe";
import { blog as mutualFundsMadeSimpleBeginnersGuide } from "./mutual-funds-made-simple-beginners-guide";
import { blog as dailyWeeklyMonthlySipComparison } from "./daily-weekly-monthly-sip-comparison";
import { blog as arbitrageFundsVsLiquidFunds } from "./arbitrage-funds-vs-liquid-funds";
import { blog as xirrVsCagr } from "./xirr-vs-cagr";
import { blog as totalExpenseRatio } from "./total-expense-ratio-in-mutual-funds";

export const blogs = [
    mutualFundBasics, 
    mutualFundTypes, 
    FourSmartWaysToMaximizeSIPReturns,
    savingsVsInvestment,
    wayToWealthInvestingRules,
    magicOfCompounding,
    preservingWealthZeroReturnMarket,
    activeVsPassiveFunds,
    goalBasedFinancialPlanning,
    sipParadoxMarketPanicStrategy,
    smartWaysToSaveTaxAndBuildWealth,
    truthAboutIndiaRealInflationRate,
    emiDebtTrapLifestyleInflation,
    psychologyOfInvestingClearMindWealth,
    smartAssetAllocation,
    whyDiyInvestingCouldCostYouLakhs,
    emergencyFundsLiquidityWealthSecurity,
    costOfDelayInInvestmentsCompounding,
    threeMostExpensiveFinancialMistakes,
    whyIndianFamiliesShouldChooseMutualFunds,
    capitalProtectionGrowYourWealthWhileStayingSafe,
    mutualFundsMadeSimpleBeginnersGuide,
    dailyWeeklyMonthlySipComparison,
    arbitrageFundsVsLiquidFunds,
    xirrVsCagr,
    totalExpenseRatio,
].filter(blog => visibility.isPublicRoute('/blogs/' + blog.slug)).map(blog => ({
  ...blog,
  category: Array.isArray(blog.category) ? [...new Set(blog.category.filter(visibility.isPmsVisible))] : blog.category,
  tags: Array.isArray(blog.tags) ? [...new Set(blog.tags.filter(visibility.isPmsVisible))] : blog.tags,
}));
