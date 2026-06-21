"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { galleryCategories } from "@/data/gallery-data";
import AnimatedSection, { AnimatedItem } from "@/app/components/AnimatedSection";

export default function PortfolioPage() {
  const [active, setActive] = useState(galleryCategories[0].slug);
  const category = galleryCategories.find((c) => c.slug === active) ?? galleryCategories[0];

  const [emblaRef] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);

  return (
    <main className="w-full">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-10">
        <AnimatedSection>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-ink mb-3">Product Gallery</h1>
          <p className="text-mute max-w-2xl">
            Explore our complete portfolio of signage projects organized by product category.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.1}>
          <div className="flex flex-wrap gap-2">
            {galleryCategories.map((cat) => (
              <button
                key={cat.slug}
                onClick={() => setActive(cat.slug)}
                className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
                  active === cat.slug
                    ? "bg-ink text-white"
                    : "bg-canvas border border-hairline text-ink hover:border-hairline"
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection key={category.slug}>
          <div className="overflow-hidden rounded-2xl shadow-xl mb-8" ref={emblaRef}>
            <div className="flex">
              {category.images.map((src, i) => (
                <div key={`${src}-${i}`} className="relative min-w-full h-[250px] sm:h-[400px] md:h-[500px]">
                  <Image src={src} alt={`${category.name} ${i + 1}`} fill className="object-cover" sizes="100vw" priority={i === 0} />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-6 sm:p-8">
                    <h2 className="text-white text-2xl sm:text-3xl font-bold">{category.name}</h2>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {category.images.map((src, i) => (
              <AnimatedItem key={`${src}-${i}`} delay={i * 0.04}>
                <div className="relative aspect-square rounded-xl overflow-hidden shadow-md group">
                  <Image
                    src={src}
                    alt={`${category.name} ${i + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
              </AnimatedItem>
            ))}
          </div>
        </AnimatedSection>

        <AnimatedSection className="text-center">
          <Link href="/contact-us" className="btn-primary text-white font-bold px-8 py-3 rounded-full transition">
            Get a Quote
          </Link>
        </AnimatedSection>
      </div>
    </main>
  );
}
