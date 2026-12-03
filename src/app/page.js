import Image from "next/image";
import visibility from "@/config/siteFeatures.cjs";
import styles from "./page.module.css";
import Topbar from "@/components/Topbar/Topbar";
import Navbar from "@/components/Navbar/Navbar";
import TickerStrip from "@/components/TickerStrip/TickerStrip";
import Hero from "@/components/Hero/Hero";
import ServicesSection from "@/components/Services/ServicesSection";
import GetStarted from "@/components/GetStarted/GetStarted";
import InvestmentPartnerSection from "@/components/InvestmentPartner/InvestmentPartnerSection";
import Counter from "@/components/Counter/Counter";
import StrategicPlanningProcess from "@/components/StrategicPlanning/StrategicPlanningProcess";
import DownloadAppSection from "@/components/DownloadApp/DownloadAppSection";
import CtaStripSection from "@/components/CtaStrip/CtaStripSection";
import CalculatorSection from "@/components/Calculator/CalculatorSection";
import SipCalculator from "@/components/SipCalculator/SipCalculator";
import AboutSection from "@/components/About/AboutSection";
import AssociatePartners from "@/components/AssociatePartners/AssociatePartners";
import OurAssociates from "@/components/OurAssociates/OurAssociates";
import ExploreFunds from "@/components/ExploreFunds/ExploreFunds";
import Benefits from "@/components/Benefits/Benefits";
import StartSIPSection from "@/components/StartSIPSection/StartSIPSection";
import Footer from "@/components/Footer/Footer";
import FaqAndContact from "@/components/FaqAndContact/FaqAndContact";
import Blogs from "@/components/Blogs/Blogs";
import Testimonials from "@/components/Testimonials/Testimonials";
import BillionaireClub from "@/components/BillionaireClub/BillionaireClub";
import AwardsRecognition from "@/components/AwardsRecognition/AwardsRecognition";
import AboutValues from "@/components/ValuesSection/ValuesSection";
import FloatingSidebar from "@/components/FloatingSidebar/FloatingSidebar";
import seoData from "@/data/seoData";
import { createPageMetadata } from "@/utils/metadata";
import JsonLd from "@/components/JsonLd/JsonLd";
import { homeFaqData } from "@/data/homeFaqData";
import { createFaqSchema } from "@/utils/schema";

export const metadata = createPageMetadata(seoData["/"]);


export default function Home() {
  return (
    <>
      <JsonLd data={createFaqSchema(homeFaqData)} />
      <Topbar />
      <Navbar />
      <TickerStrip />
      <Hero />
      <ServicesSection highlightAdvisorAppointments />
      <OurAssociates />
      <GetStarted />
      {/* <Counter /> */}
      {/* <AboutValues /> */}
      {/* <InvestmentPartnerSection /> */}
      {/* <AboutSection /> */}
      {/* <StrategicPlanningProcess /> */}
      {/* <Benefits title="Mutual Funds" /> */}
      <CtaStripSection />
      <ExploreFunds />
      <DownloadAppSection />
      <AssociatePartners />
      <StartSIPSection />
      {/* <CalculatorSection /> */}
      <BillionaireClub />
      {/* <SipCalculator /> */}
      {/* <AwardsRecognition /> */}
      {visibility.siteFeatures.externalReviews && <Testimonials />}
      <FaqAndContact />
      <Blogs />
      <Footer />
    </>
  );
}
