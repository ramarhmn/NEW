import { AboutSection } from "@/components/sections/home/about-section";
import { BrandMarqueeSection } from "@/components/sections/home/brand-marquee-section";
import { HeroSection } from "@/components/sections/home/hero-section";
import { SelectedWorkSection } from "@/components/sections/home/selected-work-section";
import { ServicesSection } from "@/components/sections/home/services-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <SelectedWorkSection />
      <BrandMarqueeSection />
    </main>
  );
}
