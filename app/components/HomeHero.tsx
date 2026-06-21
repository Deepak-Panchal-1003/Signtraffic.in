"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { getHomeHeroSlides } from "@/data/gallery-data";

const slides = getHomeHeroSlides();

function LocationCard({ className = "" }: { className?: string }) {
  return (
    <div className={`bg-canvas p-4 sm:p-6 border border-hairline w-full shadow-lg ${className}`}>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <p className="text-sm font-medium text-ink flex items-center gap-2">
          <svg className="w-4 h-4 text-ink shrink-0" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5S10.62 6.5 12 6.5s2.5 1.12 2.5 2.5S13.38 11.5 12 11.5z" />
          </svg>
          Find Your Location
        </p>
        <Link href="/franchise-opportunities" className="self-start sm:self-auto btn-sm btn-secondary whitespace-nowrap">
          Franchise →
        </Link>
      </div>
      <input
        type="text"
        placeholder="City, State or ZIP Code"
        className="w-full border border-hairline bg-soft-cloud px-4 py-3 outline-none focus:ring-2 focus:ring-ink focus:border-transparent mb-3 text-sm"
      />
      <Link href="/worldwide" className="btn-primary text-sm w-full">
        Search Locations
      </Link>
    </div>
  );
}

function CarouselDots({
  count,
  active,
  onSelect,
  variant = "light",
}: {
  count: number;
  active: number;
  onSelect: (i: number) => void;
  variant?: "light" | "dark";
}) {
  const activeClass = variant === "light" ? "bg-white w-7" : "bg-ink w-7";
  const inactiveClass = variant === "light" ? "bg-white/50 w-2" : "bg-hairline w-2";

  return (
    <div className="carousel-dots" role="tablist" aria-label="Carousel pagination">
      {Array.from({ length: count }).map((_, index) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          aria-label={`Go to slide ${index + 1}`}
          aria-selected={index === active}
          className={`h-2 rounded-full transition-all duration-300 shrink-0 ${
            index === active ? activeClass : inactiveClass
          }`}
        />
      ))}
    </div>
  );
}

export default function HomeHero() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback((index: number) => emblaApi?.scrollTo(index), [emblaApi]);
  const currentSlide = slides[selectedIndex];

  return (
    <section className="w-full pt-4 sm:pt-6 lg:pt-8 pb-6 sm:pb-8">
      <div className="page-container">
        <div className="relative w-full">
          <div className="w-full overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {slides.map((slide, index) => (
                <div
                  key={slide.src}
                  className="relative flex-[0_0_100%] w-full h-[400px] sm:h-[460px] md:h-[540px] lg:h-[600px] shrink-0"
                >
                  <Image
                    src={slide.src}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 1280px"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="absolute inset-0 bg-black/40 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/65 to-black/30 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none lg:hidden" />

          <div className="absolute inset-0 flex items-end lg:items-center pointer-events-none pb-6 sm:pb-8 lg:pb-0 px-5 sm:px-6 lg:px-8 xl:px-12">
            <div className="relative z-10 w-full py-6 sm:py-10 lg:py-12 pointer-events-auto">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 lg:gap-10 max-w-full">
                <div className="flex flex-col gap-3 sm:gap-4 min-w-0 lg:max-w-[55%] xl:max-w-[58%]">
                  <motion.span
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="inline-block self-start text-xs sm:text-xs font-medium uppercase tracking-widest text-white/90 border border-white/30 rounded-full px-3 py-1.5"
                  >
                    MAKE YOUR STATEMENT™
                  </motion.span>

                  <h1
                    className="text-3xl sm:text-3xl md:text-4xl lg:text-[3.25rem] font-medium uppercase leading-[1.08] text-white"
                    style={{
                      fontFamily: "var(--font-display), var(--font-sans), sans-serif",
                      textShadow: "0 2px 12px rgba(0,0,0,0.8)",
                    }}
                  >
                    Transform Your Business with SIGNTRAFFIC Custom Signs
                  </h1>

                  <AnimatePresence mode="wait">
                    <motion.p
                      key={selectedIndex}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-base sm:text-base md:text-lg text-white/90 font-medium"
                    >
                      {currentSlide?.title}
                    </motion.p>
                  </AnimatePresence>

                  <p className="text-sm sm:text-sm md:text-base text-white/70 leading-relaxed">
                    From custom signage and vehicle graphics to digital displays and branded environments,
                    SIGNTRAFFIC helps businesses attract attention and grow their brand.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 pt-1 w-full sm:w-auto">
                    <Link href="/contact-us" className="btn-primary text-base sm:text-sm w-full sm:w-auto">
                      Request a Quote
                    </Link>
                    <Link href="/explore" className="btn-outline-on-image text-base sm:text-sm w-full sm:w-auto">
                      Explore Solutions
                    </Link>
                  </div>
                </div>

                <div className="hidden lg:block w-80 xl:w-96 shrink-0">
                  <LocationCard />
                </div>
              </div>
            </div>
          </div>
        </div>

        <CarouselDots count={slides.length} active={selectedIndex} onSelect={scrollTo} variant="dark" />

        <div className="lg:hidden mt-4">
          <LocationCard />
        </div>
      </div>
    </section>
  );
}
