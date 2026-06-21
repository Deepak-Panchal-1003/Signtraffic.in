"use client";

import Link from "next/link";
import Image from "next/image";
import { getHomeIndustriesBanner } from "@/data/gallery-data";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";

const industries = [
  "Arts, Entertainment and Recreation",
  "Automotive",
  "Branding and Rebranding",
  "Education",
  "Finance and Insurance",
  "Fitness and Sport",
  "Healthcare, Dentists & Doctors",
  "Hotels and Hospitality",
  "Manufacturing",
  "Museum & Visitor Center",
  "Personal Care Services",
  "Professional, Scientific and Tech Services",
  "Property Management",
  "Real Estate, Renting and Leasing",
  "Religious Organizations",
  "Restaurants and Food Services",
  "Retail and Sales",
  "Social and Community Organizations",
  "Transportation and Warehousing",
  "Venues, Events and Convention Centers",
  "Wholesale Trade",
  "Construction",
];

const bannerImage = getHomeIndustriesBanner();

function toSlug(name: string): string {
  return name.toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}

export default function Industries() {
  return (
    <AnimatedSection className="w-full bg-canvas py-8 sm:py-12 lg:py-14">
      <div className="page-container">
        <div className="relative h-36 sm:h-48 overflow-hidden mb-6 sm:mb-10">
          <Image
            src={bannerImage}
            alt="Industries we serve"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent flex items-center px-4 sm:px-8">
            <div>
              <h2 className="heading-xl text-white mb-1">Industries We Serve</h2>
              <p className="text-white/70 text-sm sm:text-base max-w-lg">
                Custom signage and visual solutions across every sector.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
          {industries.map((industry, i) => (
            <AnimatedItem key={industry} delay={(i % 8) * 0.05}>
              <Link
                href={`/industries/${toSlug(industry)}`}
                className="group flex items-center gap-3 bg-soft-cloud hover:bg-ink border border-hairline hover:border-ink px-5 py-4 transition-colors"
              >
                <span className="w-2 h-2 rounded-full bg-ink group-hover:bg-canvas shrink-0 transition-colors" />
                <span className="text-ink group-hover:text-white font-medium text-sm leading-snug transition-colors">
                  {industry}
                </span>
              </Link>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
