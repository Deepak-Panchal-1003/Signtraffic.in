import Image from "next/image";
import HomeHero from "./components/HomeHero";
import { Timeline } from "./components/Timeline";
import SolutionsCarousel from "./components/SolutionsCarousel";
import Industries from "./components/Industries";
import BrandSection from "./components/BrandSection";
import PopularProducts from "./components/PopularProducts";
import PortfolioGallery from "./components/PortfolioGallery";
import { getHomeTimelineImages } from "@/data/gallery-data";

const timelineImages = getHomeTimelineImages(5);

const timelineData = [
  {
    title: "1985",
    content: (
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-8 items-start">
        <div className="flex-1 min-w-0">
          <h4 className="heading-md mb-2">SIGNTRAFFIC Founded</h4>
          <p className="body-md text-mute leading-relaxed">
            SIGNTRAFFIC International was founded in Dallas, Texas, opening its first location and pioneering the quick-turnaround sign industry.
          </p>
        </div>
        <div className="relative w-full lg:w-72 xl:w-80 min-h-[180px] sm:min-h-[200px] shrink-0 bg-soft-cloud overflow-hidden">
          <Image src={timelineImages[0]} alt="SIGNTRAFFIC Founded" fill className="image-contain" sizes="320px" />
        </div>
      </div>
    ),
  },
  {
    title: "1990",
    content: (
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-8 items-start">
        <div className="flex-1 min-w-0">
          <h4 className="heading-md mb-2">Franchising Begins</h4>
          <p className="body-md text-mute leading-relaxed">
            SIGNTRAFFIC expanded through franchising, rapidly growing to over 100 locations across the United States and Canada.
          </p>
        </div>
        <div className="relative w-full lg:w-72 xl:w-80 min-h-[180px] sm:min-h-[200px] shrink-0 bg-soft-cloud overflow-hidden">
          <Image src={timelineImages[1]} alt="Franchising" fill className="image-contain" sizes="320px" />
        </div>
      </div>
    ),
  },
  {
    title: "2000",
    content: (
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-8 items-start">
        <div className="flex-1 min-w-0">
          <h4 className="heading-md mb-2">Going Global</h4>
          <p className="body-md text-mute leading-relaxed">
            International expansion kicked off with new locations in the UK, Australia, and beyond — bringing SIGNTRAFFIC to a worldwide audience.
          </p>
        </div>
        <div className="relative w-full lg:w-72 xl:w-80 min-h-[180px] sm:min-h-[200px] shrink-0 bg-soft-cloud overflow-hidden">
          <Image src={timelineImages[2]} alt="Going Global" fill className="image-contain" sizes="320px" />
        </div>
      </div>
    ),
  },
  {
    title: "2010",
    content: (
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-8 items-start">
        <div className="flex-1 min-w-0">
          <h4 className="heading-md mb-2">Digital Signage Era</h4>
          <p className="body-md text-mute leading-relaxed">
            SIGNTRAFFIC embraced digital signage and visual communications, expanding services beyond traditional signs to full-scale branding solutions.
          </p>
        </div>
        <div className="relative w-full lg:w-72 xl:w-80 min-h-[180px] sm:min-h-[200px] shrink-0 bg-soft-cloud overflow-hidden">
          <Image src={timelineImages[3]} alt="Digital Signage" fill className="image-contain" sizes="320px" />
        </div>
      </div>
    ),
  },
  {
    title: "2020",
    content: (
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-8 items-start">
        <div className="flex-1 min-w-0">
          <h4 className="heading-md mb-2">10+ Locations Pan India</h4>
          <p className="body-md text-mute leading-relaxed">
            With over 700 locations globally, SIGNTRAFFIC continues to help businesses of all sizes make their statement through innovative visual solutions.
          </p>
        </div>
        <div className="relative w-full lg:w-72 xl:w-80 min-h-[180px] sm:min-h-[200px] shrink-0 bg-soft-cloud overflow-hidden">
          <Image src={timelineImages[4]} alt="700 Locations" fill className="image-contain" sizes="320px" />
        </div>
      </div>
    ),
  },
];

export default function Home() {
  return (
    <main className="section-stack">
      <HomeHero />
      <PortfolioGallery />
      <Timeline data={timelineData} />
      <SolutionsCarousel />
      <Industries />
      <BrandSection />
      <PopularProducts />
    </main>
  );
}
