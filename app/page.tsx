import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { RoadmapSection } from "@/components/sections/RoadmapSection";
import { ToolsStackSection } from "@/components/sections/ToolsStackSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { AmbientBackground } from "@/components/ui/AmbientBackground";

export default function Home() {
  return (
    <>
      <AmbientBackground />
      <Navbar />
      <main className="pt-24 md:pt-32">
        <HeroSection />
        <ServicesSection />
        <WhyChooseSection />
        <RoadmapSection />
        <ToolsStackSection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
