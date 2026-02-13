import Navbar from "@/components/nav/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import TrustedBy from "@/components/sections/TrustedBy";
import Pipeline from "@/components/sections/Pipeline";
import DemoVideo from "@/components/sections/DemoVideo";
import HowItWorks from "@/components/sections/HowItWorks";
import WhyNow from "@/components/sections/WhyNow";
import EverybodyWins from "@/components/sections/EverybodyWins";
import ComparisonChart from "@/components/sections/ComparisonChart";
import CampaignLayers from "@/components/sections/CampaignLayers";
import CityDashboard from "@/components/sections/CityDashboard";
import PilotSignup from "@/components/sections/PilotSignup";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero: The big promise - 95% autopilot */}
        <HeroSection />

        {/* Social proof */}
        <TrustedBy />

        {/* The Living Guide: Visual showing content transformation */}
        <Pipeline />

        {/* See it in action: Demo video */}
        <DemoVideo />

        {/* How it works: Collect → Organize → Activate */}
        <HowItWorks />

        {/* Why now: Problem/solution - campaigns go quiet */}
        <WhyNow />

        {/* Everybody wins: Stakeholder benefits */}
        <EverybodyWins />

        {/* Comparison: Traffic over time */}
        <ComparisonChart />

        {/* Campaigns as layers */}
        <CampaignLayers />

        {/* City dashboard / reporting */}
        <CityDashboard />

        {/* Pilot Program signup form */}
        <PilotSignup />
      </main>
      <Footer />
    </>
  );
}
