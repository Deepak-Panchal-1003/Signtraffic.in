"use client";

import Link from "next/link";
import { useState } from "react";
import { galleryCategories } from "@/data/gallery-data";
import AnimatedSection from "./AnimatedSection";
import PortfolioMasonry from "./PortfolioMasonry";

const MAX_IMAGES_PER_CATEGORY = 12;

export default function PortfolioGallery() {
  const [activeCategory, setActiveCategory] = useState(galleryCategories[0].slug);
  const current = galleryCategories.find((c) => c.slug === activeCategory) ?? galleryCategories[0];

  return (
    <AnimatedSection className="w-full bg-soft-cloud py-8 sm:py-12">
      <div className="page-container flex flex-col gap-6 sm:gap-10">
        <div className="w-full text-left sm:text-center max-w-2xl sm:mx-auto">
          <h2 className="heading-xl mb-3">Our Signage Portfolio</h2>
          <p className="body-md text-mute">
            Browse real projects across {galleryCategories.length} product categories — from building signs to LED displays.
          </p>
        </div>

        <AnimatedSection delay={0.1}>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-5 px-5 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
            {galleryCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActiveCategory(cat.slug)}
                className={activeCategory === cat.slug ? "filter-chip-active shrink-0 text-xs sm:text-sm" : "filter-chip shrink-0 text-xs sm:text-sm"}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection key={current.slug} delay={0.05}>
          <PortfolioMasonry
            images={current.images}
            title={current.name}
            showFeatured
            categoryName={current.name}
            projectCount={current.images.length}
            maxImages={MAX_IMAGES_PER_CATEGORY}
          />
        </AnimatedSection>

        <AnimatedSection className="text-center pt-4 pb-8 sm:pb-12">
          <Link href="/contact-us" className="btn-primary">
            Request a Quote for {current.name}
          </Link>
        </AnimatedSection>
      </div>
    </AnimatedSection>
  );
}
