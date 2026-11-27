import type { Metadata } from "next";

import { servicesPage } from "@/lib/site";
import PageHero from "@/components/sections/PageHero";
import ServicesList from "@/components/sections/ServicesList";
import ParallaxBand from "@/components/sections/ParallaxBand";
import Tiles from "@/components/sections/Tiles";
import FaqSection from "@/components/sections/FaqSection";

export const metadata: Metadata = {
  title: "Premium Hospitality Services for Hotels & Resorts",
  description:
    "Recruitment, HR, training, project launch, turnaround, branding, franchising, star ratings and catering — premium hospitality services, all under one roof.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker={servicesPage.label}
        script={servicesPage.script}
        title={servicesPage.title}
        intro={servicesPage.intro}
        image="/images/services-banner.webp"
        crumb="Our Services"
      />
      <ServicesList showIntro={false} />
      <Tiles />
      <ParallaxBand />
      <FaqSection />
    </>
  );
}
