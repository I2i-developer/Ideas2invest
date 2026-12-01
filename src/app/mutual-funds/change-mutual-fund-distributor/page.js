import BannerSection from "@/components/BannerSection/BannerSection";
import ServiceBenefits from "@/components/ServiceBenefits/ServiceBenefits";
import BreadcrumbStrip from "@/components/BreadcrumbStrip/BreadcrumbStrip";
import Navbar from "@/components/Navbar/Navbar";
import InfoWithTableSection from "@/components/SipInfo/InfoWithTable";
import Topbar from "@/components/Topbar/Topbar";
import OurAssociates from "@/components/OurAssociates/OurAssociates";
import ExploreMutualFunds from "@/components/ExploreFunds/ExploreFunds";
import ServiceSteps from "@/components/ServiceSteps/ServiceSteps";
import InvestorPersonaSection from "@/components/InvestorPersona/InvestorPersona";
import ServiceCaseStudy from "@/components/ServiceCaseStudy/ServiceCaseStudy";
import StartSIPSection from "@/components/StartSIPSection/StartSIPSection";
import Footer from "@/components/Footer/Footer";
import FAQContactSection from "@/components/FaqAndContact/FaqAndContact";
import Blogs from "@/components/Blogs/Blogs";
import ServiceCTASection from "@/components/ServiceCTA/ServiceCTA";
import ServiceComparison from "@/components/ServiceComparison/ServiceComparison";
import { Wallet, TrendingUp } from "lucide-react";
import seoData from "@/data/seoData";
import { createPageMetadata } from "@/utils/metadata";

export const metadata = createPageMetadata(seoData["/mutual-funds/change-mutual-fund-distributor"]);

export default function ChangeDistributorPage() {
    const columns = [
        "Requirement",
        "Details",
    ];

    const rows = [
        ["Minimum Balance", "No minimum balance required to switch"],
        ["Documents Needed", "PAN, KYC, and existing distributor details"],
        ["Processing Time", "Usually 7-10 business days"],
        ["Fees", "No fees charged by AMCs for switching"],
    ];

    const benefits = [
        {
            title: "Better Guidance",
            description: "Ask the distributor for product information, applicable charges and transaction assistance.",
            icon: "/assets/images/icons/advice.svg",
            image: "/assets/images/services/advice.jpg",
        },
        {
            title: "Consolidate Your Investments",
            description: "Manage all your mutual fund investments under one distributor for easier tracking and reporting.",
            icon: "/assets/images/icons/consolidate.svg",
            image: "/assets/images/services/distributor2.jpg",
        },
        {
            title: "Cost Efficiency",
            description: "Switching can help you improve transparency, simplify tracking, and access suitable mutual fund options.",
            icon: "/assets/images/icons/efficiency.svg",
            image: "/assets/images/services/distributor3.jpg",
        },
        {
            title: "Seamless Process",
            description: "Our team ensures a hassle-free transition without affecting your ongoing investments.",
            icon: "/assets/images/icons/digital.svg",
            image: "/assets/images/services/distributor4.jpg",
        },
    ];

    const steps = [
        {
            title: "Share Details",
            description: "Provide your current mutual fund portfolio and distributor information.",
            icon: "/assets/images/icons/share.png",
        },
        {
            title: "Verify KYC",
            description: "Ensure your KYC is up to date for a smooth transfer process.",
            icon: "/assets/images/icons/kyc.png",
        },
        {
            title: "Submit Switch Request",
            description: "We initiate the distributor change request with your existing AMC.",
            icon: "/assets/images/icons/request.png",
        },
        {
            title: "Confirm & Start",
            description: "Once the change is approved, request investment records, product information and transaction assistance from your new distributor.",
            icon: "/assets/images/icons/start.png",
        },
    ];

    const personas = [
        {
            name: "Young Investor",
            tagline: "Seeking product information",
            avatar: "/assets/images/icons/young.png",
            image: "/assets/images/personas/distributor1.jpg",
            title: "Smart Start",
            description: "Young investors often seek guidance on SIPs and ELSS. Switching to the right distributor ensures they start investing smartly.",
            benefits: [
                "Investment information",
                "Better decisions through informed guidance",
                "Track investments easily",
            ],
        },
        {
            name: "Family Investor",
            tagline: "Consolidating multiple funds",
            avatar: "/assets/images/icons/family.png",
            image: "/assets/images/personas/distributor2.jpg",
            title: "Organized Portfolio",
            description: "Consolidating holdings may make investment records easier to access and review.",
            benefits: [
                "Simplified portfolio",
                "Product information and transaction support",
                "Better tax efficiency",
            ],
        },
        {
            name: "Retirement Seeker",
            tagline: "Optimizing income & safety",
            avatar: "/assets/images/icons/retire.png",
            image: "/assets/images/personas/distributor3.jpg",
            title: "Peace of Mind",
            description: "Retirees ensure smooth fund management and better income strategies by switching to a reliable distributor.",
            benefits: [
                "Regular income information",
                "Capital protection strategies",
                "Stress-free investment management",
            ],
        },
    ];

    const caseStudies = [
        {
            name: "Rahul, 35",
            role: "Young Professional",
            problem: "Rahul used multiple distributors and wanted a consolidated view of his investments.",
            strategy: "He switched to a single distributor who consolidated his portfolio.",
            outcome: "Now, he has a clearer view and receives better investment guidance.",
            learning: "A right distributor simplifies investments and improves returns.",
        },
        {
            name: "Sunita, 50",
            role: "Family Investor",
            problem: "Sunita had investments scattered across multiple AMCs.",
            strategy: "She moved all her funds to a trusted distributor.",
            outcome: "Her portfolio is now easier to track and she optimized tax benefits.",
            learning: "Consolidation ensures efficiency and better management.",
        },
    ];

    const options = [
        {
            title: "Stay with Current Distributor",
            tagline: "No change, continue as-is",
            icon: <Wallet />,
            pros: [
                "No paperwork",
                "Existing relationship maintained",
            ],
            cons: ["May need to obtain product information separately", "Support depends on the selected service provider"],
            highlight: false,
        },
        {
            title: "Switch Distributor",
            tagline: "Get expert guidance and consolidation",
            icon: <TrendingUp />,
            pros: [
                "Better guidance & tracking",
                "Portfolio consolidation",
                "Potential for higher returns",
            ],
            cons: ["Requires a simple KYC & switch process"],
            highlight: true,
        },
    ];

    return (
        <>
            <Topbar />
            <Navbar />
            <BannerSection pageKey="changeDistributor" />
            <BreadcrumbStrip pageKey="mutual-funds/change-mutual-fund-distributor" />
            <InfoWithTableSection
                title="Change Your Mutual Fund Distributor"
                description="Switch your mutual fund distributor easily to get better guidance, consolidated tracking, and improved investment management."
                columns={columns}
                rows={rows}
            />
            <ServiceBenefits title="Why Switch Your Distributor?" benefits={benefits} />
            <ServiceSteps title="How to Change Your Distributor" steps={steps} />
            <ServiceComparison
                title="Distributor Options"
                description="Compare staying with your current distributor versus switching to a better one."
                options={options}
            />
            <InvestorPersonaSection title="Who Benefits from Switching?" personas={personas} />
            <StartSIPSection />
            <ExploreMutualFunds />
            <ServiceCaseStudy
                title="Real-Life Success Stories"
                description="See how investors optimized their investments by switching distributors."
                caseStudies={caseStudies}
            />
            <ServiceCTASection
                title="Switch Your Distributor Today"
                description={"Get product information and assistance with consolidating investment records."}
                benefits={[
                    "Simplified investment tracking",
                    "Better guidance for SIP & Lumpsum",
                    "No fees for switching",
                    "Start your journey hassle-free",
                ]}
                ctaText="Switch Now"
                ctaLink="/contact"
                image="/assets/images/icons/mutual-fund-distributor-cta.png"
            />
            <OurAssociates />
            <Blogs />
            <FAQContactSection />
            <Footer />
        </>
    );
}
