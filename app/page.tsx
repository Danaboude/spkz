import { Hero } from "../components/Hero";
import { Overview } from "../components/Overview";
import { ValueProps } from "../components/ValueProps";
import { TokenSummary } from "../components/TokenSummary";
import { FAQ } from "../components/FAQ";
import { FinalCTA } from "../components/FinalCTA";
import { Footer } from "../components/Footer";
import { FloatingObjects } from "../components/FloatingObjects";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0A111F] overflow-x-hidden relative">
      {/* 3D Floating Background Objects */}
      <FloatingObjects />

      {/* Main Content */}
      <div className="relative z-10">
        <Hero />
        <Overview />
        <ValueProps />
        <TokenSummary />
        <FAQ />
        <FinalCTA />
        <Footer />
      </div>
    </div>
  );
}
