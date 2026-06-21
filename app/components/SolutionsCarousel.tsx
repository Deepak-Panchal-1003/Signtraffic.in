"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { getHomeSolutionsSlides } from "@/data/gallery-data";
import AnimatedSection from "./AnimatedSection";

const slides = getHomeSolutionsSlides();

const AUTOPLAY_DELAY = 5000;

export default function SolutionsCarousel() {
  const [current, setCurrent] = useState(0);

  const prev = useCallback(() => setCurrent((c) => (c === 0 ? slides.length - 1 : c - 1)), []);
  const next = useCallback(() => setCurrent((c) => (c === slides.length - 1 ? 0 : c + 1)), []);

  useEffect(() => {
    const timer = setInterval(next, AUTOPLAY_DELAY);
    return () => clearInterval(timer);
  }, [next]);

  const slide = slides[current];
  const featuredImage = slide.image2 || slide.image;

  return (
    <AnimatedSection className="w-full bg-soft-cloud py-8 sm:py-12 lg:py-14">
      <div className="page-container">
        <div className="flex items-center justify-between mb-6 sm:mb-8">
          <p className="caption-sm tracking-wide">
            {current + 1} / {slides.length}
          </p>
          <div className="flex gap-2">
            <button onClick={prev} className="w-10 h-10 rounded-full bg-canvas border border-hairline flex items-center justify-center text-lg transition" aria-label="Previous">‹</button>
            <button onClick={next} className="w-10 h-10 rounded-full bg-canvas border border-hairline flex items-center justify-center text-lg transition" aria-label="Next">›</button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 lg:gap-12 items-center">
          {/* Left: copy */}
          <div className="flex flex-col gap-5 sm:gap-6 order-2 lg:order-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col gap-4"
              >
                <h2 className="heading-xl leading-tight">{slide.heading}</h2>
                <p className="body-md text-mute">{slide.description}</p>
                <div className="border-l-2 border-ink pl-4 py-1">
                  <h3 className="body-strong">{slide.card.title}</h3>
                  <p className="caption-md mt-1">{slide.card.text}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            <Link href={slide.buttonHref} className="self-start btn-primary text-sm sm:text-base">
              {slide.buttonText}
            </Link>
          </div>

          {/* Right: full editorial image */}
          <div className="relative w-full order-1 lg:order-2 aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] min-h-[240px] sm:min-h-[300px] overflow-hidden bg-canvas">
            <AnimatePresence mode="wait">
              <motion.div
                key={featuredImage}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0"
              >
                <Image
                  src={featuredImage}
                  alt={slide.heading}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="carousel-dots mt-6 sm:mt-8">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`h-2.5 rounded-full transition-all duration-300 ${i === current ? "bg-ink w-6" : "bg-hairline w-2.5"}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
