"use client";

import Image from "next/image";
import Link from "next/link";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";

const HOME_SECTIONS = [
  {
    image: "/sections/section-01.jpg",
    title: "Portfolio Showcase",
    desc: "Browse our latest signage projects across industries.",
    layout: "wide" as const,
  },
  {
    image: "/sections/section-02.jpg",
    title: "Featured Solutions",
    desc: "Custom design, production, and installation under one roof.",
    layout: "split" as const,
  },
  {
    image: "/sections/section-03.jpg",
    title: "Trusted Worldwide",
    desc: "10+ locations delivering quality signage pan India.",
    layout: "stats" as const,
  },
  {
    image: "/sections/section-04.jpg",
    title: "Product Categories",
    desc: "Exterior, interior, and custom graphics for every need.",
    layout: "cards" as const,
  },
  {
    image: "/sections/section-05.jpg",
    title: "Quick Navigation",
    desc: "Find products, services, and support resources fast.",
    layout: "links" as const,
  },
];

export default function DesignShowcase() {
  return (
    <section className="w-full bg-canvas py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto flex flex-col gap-10 sm:gap-14">
        <AnimatedSection className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-ink mb-3">
            Visual Solutions That Stand Out
          </h2>
          <p className="text-mute text-sm sm:text-base">
            Explore our comprehensive signage services — designed for impact, built to last.
          </p>
        </AnimatedSection>

        {HOME_SECTIONS.map((section, i) => (
          <AnimatedSection key={section.title} delay={i * 0.05}>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 items-center">
              <AnimatedItem
                delay={0.1}
                className={`relative overflow-hidden rounded-2xl shadow-lg group ${
                  section.layout === "wide" ? "lg:col-span-2 aspect-[16/6]" : "aspect-[16/10]"
                }`}
              >
                <Image
                  src={section.image}
                  alt={section.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </AnimatedItem>

              {section.layout !== "wide" && (
                <AnimatedItem delay={0.2} className="flex flex-col gap-4 px-2 sm:px-0">
                  <h3 className="text-xl sm:text-2xl font-bold text-ink">{section.title}</h3>
                  <p className="text-mute text-sm sm:text-base leading-relaxed">{section.desc}</p>
                  <Link
                    href="/products"
                    className="self-start text-ink hover:text-red-700 font-semibold text-sm transition inline-flex items-center gap-2 group"
                  >
                    Explore more
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </AnimatedItem>
              )}
            </div>
          </AnimatedSection>
        ))}
      </div>
    </section>
  );
}
