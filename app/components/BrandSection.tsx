"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { getHomeBrandImage } from "@/data/gallery-data";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";

const services = [
  { label: "Content Development", href: "/design-services" },
  { label: "Installation Services", href: "/installation-services" },
  { label: "Graphic Design", href: "/design-services/graphic-design" },
  { label: "Project Management", href: "/services" },
];

const highlights = [
  "Custom design from concept to completion",
  "Nationwide installation & project management",
  "Premium materials built to last outdoors",
];

const rotatingWords = ["Signage", "Graphics", "Displays", "Environments"];

const brandImage = getHomeBrandImage() || "/cro1.jpg";

function DynamicBrandTitle() {
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((i) => (i + 1) % rotatingWords.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const currentWord = rotatingWords[wordIndex];

  return (
    <h2
      className="text-[1.75rem] sm:text-4xl lg:text-[2.5rem] xl:text-[2.75rem] font-medium uppercase leading-[1.08] text-ink"
      style={{ fontFamily: "var(--font-display), var(--font-sans), sans-serif" }}
    >
      <span className="block">Turn Bold Ideas Into</span>
      <span className="block mt-1">
        Brilliant{" "}
        <span className="inline-block relative align-bottom min-w-[11.5ch] sm:min-w-[13ch]">
          <AnimatePresence mode="wait">
            <motion.span
              key={currentWord}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="inline-block text-ink"
              aria-live="polite"
            >
              {currentWord}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </h2>
  );
}

export default function BrandSection() {
  return (
    <section className="w-full hairline-top">
      <div className="flex flex-col lg:flex-row lg:min-h-[520px]">
        <AnimatedSection
          direction="left"
          className="w-full lg:w-1/2 bg-canvas flex flex-col justify-center px-5 sm:px-8 md:px-12 lg:px-14 xl:px-16 py-10 sm:py-12 lg:py-16 gap-5 sm:gap-6"
        >
          <span className="caption-sm uppercase tracking-widest text-mute">
            Design &amp; Services
          </span>

          <DynamicBrandTitle />

          <p className="body-md text-mute max-w-lg">
            We turn everyday spaces into exciting environments to meet your business goals.
          </p>

          <ul className="flex flex-col gap-2.5 max-w-lg">
            {highlights.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-ink">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-ink shrink-0" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
            {services.map((service, i) => (
              <AnimatedItem key={service.label} delay={i * 0.08}>
                <Link
                  href={service.href}
                  className="filter-chip w-full justify-center hover:bg-ink hover:text-white hover:border-ink"
                >
                  {service.label}
                </Link>
              </AnimatedItem>
            ))}
          </div>

          <Link href="/design-services" className="btn-primary text-sm self-start mt-1">
            Explore Design Services
          </Link>
        </AnimatedSection>

        <AnimatedSection
          direction="right"
          className="w-full lg:w-1/2 relative min-h-[320px] sm:min-h-[400px] lg:min-h-[520px] bg-ink overflow-hidden"
        >
          <Image
            src={brandImage}
            alt="SIGNTRAFFIC brand signage"
            fill
            className="object-cover object-center"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 pointer-events-none">
            <p
              className="text-white/90 text-xs sm:text-sm font-medium uppercase tracking-widest"
              style={{ fontFamily: "var(--font-display), var(--font-sans), sans-serif" }}
            >
              Crafted Signage. Lasting Impact.
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
