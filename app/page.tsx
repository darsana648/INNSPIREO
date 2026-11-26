import Hero from "@/components/sections/Hero";
import FindUs from "@/components/sections/FindUs";
import Stats from "@/components/sections/Stats";
import AboutIntro from "@/components/sections/AboutIntro";
import Tiles from "@/components/sections/Tiles";
import ServicesList from "@/components/sections/ServicesList";
import Recruitment from "@/components/sections/Recruitment";
import ParallaxBand from "@/components/sections/ParallaxBand";
import Testimonials from "@/components/sections/Testimonials";
import FaqSection from "@/components/sections/FaqSection";
import GalleryStrip from "@/components/sections/GalleryStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FindUs />
      <AboutIntro />
      <Tiles />
      <Stats />
      <ServicesList limit={6} />
      <Recruitment />
      <ParallaxBand />
      <Testimonials />
      <FaqSection />
      <GalleryStrip />
    </>
  );
}
