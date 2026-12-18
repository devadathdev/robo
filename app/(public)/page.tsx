import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ProductOverview } from "@/components/home/ProductOverview";
import { FeatureSection } from "@/components/home/FeatureSection";
import { TechnologySection } from "@/components/home/TechnologySection";
import { AboutSection } from "@/components/home/AboutSection";
import { ContactCTA } from "@/components/home/ContactCTA";
import { getPublicSiteContent } from "@/services/content.service";
import { getPublishedProducts } from "@/services/product.service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "RoboBuddy | One Intelligent Companion. Multiple Possibilities.",
  description:
    "Discover RoboBuddy Personal, Kids, Work, and Edu — approachable AI-powered robotic companions engineered in India.",
};

export default async function HomePage() {
  const [siteContent, products] = await Promise.all([
    getPublicSiteContent(),
    getPublishedProducts(),
  ]);

  return (
    <>
      <HeroSection hero={siteContent.hero} />
      <ProductOverview products={products} />
      <FeatureSection highlights={siteContent.highlights} />
      <TechnologySection highlights={siteContent.highlights} />
      <AboutSection about={siteContent.about} />
      <ContactCTA highlights={siteContent.highlights} />
    </>
  );
}
