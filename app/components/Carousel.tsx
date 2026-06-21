"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { motion } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { getHomeCarouselSlides } from "@/data/gallery-data";
import AnimatedSection from "./AnimatedSection";

const slides = getHomeCarouselSlides();

export default function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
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

  return (
    <AnimatedSection className="w-full py-4 sm:py-6">
      <div className="page-container">
        <div className="relative w-full overflow-hidden">
          <div className="w-full overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {slides.map((slide, index) => (
                <div
                  key={`${slide.src}-${index}`}
                  className="relative flex-[0_0_100%] w-full h-[200px] sm:h-[300px] md:h-[380px] lg:h-[440px] shrink-0"
                >
                  <Image
                    src={slide.src}
                    alt={slide.title}
                    fill
                    priority={index === 0}
                    className="object-cover"
                    sizes="(max-width: 1280px) 100vw, 1280px"
                  />
                  <div className="absolute inset-0 bg-black/50" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />
                  <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-10">
                    {selectedIndex === index && (
                      <motion.h2
                        key={slide.src}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.35 }}
                        className="text-lg sm:text-2xl md:text-3xl lg:text-4xl font-medium uppercase leading-tight text-white text-center max-w-4xl px-2"
                        style={{
                          fontFamily: "var(--font-display), var(--font-sans), sans-serif",
                          textShadow: "0 2px 16px rgba(0,0,0,0.9)",
                        }}
                      >
                        {slide.title}
                      </motion.h2>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="carousel-dots" role="tablist" aria-label="Carousel pagination">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              aria-label={`Go to slide ${index + 1}`}
              className={`h-2 rounded-full transition-all duration-300 shrink-0 ${
                index === selectedIndex ? "w-7 bg-ink" : "w-2 bg-hairline"
              }`}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
