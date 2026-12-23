import BackgroundLamp from "@/components/BackgroundLamp";
import BrandEditorial from "@/components/BrandEditorial";
import CollectionIntro from "@/components/CollectionIntro";
import NewProducts from "@/components/FeaturedCollection";
import CaleroHero from "@/components/LandingPageClient";
import LightingCategories from "@/components/LightingCategories";
import ScrollSection from "@/components/SmoothScroll";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Calm by Design — Modern lamps for calm interiors",
  description:
    "Explore a curated collection of modern lamps for calm, thoughtful interiors. Discover table lamps, floor lamps, tripod lamps and mood lighting designed to bring warmth, focus and atmosphere into your home.",
  keywords: [
    "lamps",
    "modern lamps",
    "designer lamps",
    "table lamps",
    "floor lamps",
    "tripod lamps",
    "mood lighting",
    "interior lighting",
    "home lighting",
    "calm design",
    "minimal design",
    "warm lighting",
    "decorative lamps",
  ],
  openGraph: {
    title: "Calm by Design — Modern lamps for calm interiors",
    description:
      "Discover modern lamps, mood lighting and calm interior lighting designed to bring warmth, focus and atmosphere into your home.",
    url: "https://calero.studio",
    siteName: "Calm by Design",
    images: [
      {
        url: "/lamp.jpeg",
        width: 1200,
        height: 630,
        alt: "Modern lamp from Calm by Design",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Calm by Design — Modern lamps for calm interiors",
    description:
      "Explore modern lamps, table lamps, floor lamps and mood lighting for calm interiors.",
    images: ["/lamp.jpeg"],
  },
};

const page = () => {
  return (
    <ScrollSection>
      <div className="relative isolate">
        <div className="sticky top-0 z-0">
          <CaleroHero />
        </div>

        <div className="relative z-10 bg-white">
          <CollectionIntro />
          <NewProducts />
        </div>
      </div>

      <LightingCategories />
      <BackgroundLamp />
      <BrandEditorial />
    </ScrollSection>
  );
};

export default page;
