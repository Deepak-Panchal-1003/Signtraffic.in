"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";
import PortfolioMasonry from "./PortfolioMasonry";
import type { PageImageSet } from "@/data/gallery-data";
import { buildPageImageSet } from "@/data/gallery-data";

type SlugPageSectionsProps = {
  title: string;
  description?: string;
  sectionTitle?: string;
  relatedItems?: { name: string; slug: string }[];
  sectionSlug?: string;
  ctaHref?: string;
  ctaLabel?: string;
  images?: string[];
  imageSet?: PageImageSet;
};

const FALLBACK_IMAGES = ["/cro1.jpg", "/cro2.jpg", "/cro3.jpg", "/cro4.jpg"];

const STATS = [
  { value: 10, suffix: "+", label: "Locations Pan India" },
  { value: 12, suffix: "+", label: "Years of Experience" },
  { value: 24, suffix: "/7", label: "Customer Support" },
  { value: 100, suffix: "%", label: "Satisfaction Guaranteed" },
];

const PROCESS_STEPS = [
  { step: "01", title: "Consultation", desc: "Tell us about your vision and goals." },
  { step: "02", title: "Design", desc: "Our experts craft a custom solution." },
  { step: "03", title: "Production", desc: "High-quality materials, precision build." },
  { step: "04", title: "Installation", desc: "Professional install at your location." },
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`w-4 h-4 ${className}`}
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [mounted, setMounted] = useState(false);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(value);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted || !isInView) return;
    setCount(0);
    let frame: number;
    const duration = 1500;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [mounted, isInView, value]);

  const display = mounted && isInView ? count : value;

  return (
    <span ref={ref} className="text-3xl sm:text-4xl md:text-5xl font-medium text-ink">
      {display}{suffix}
    </span>
  );
}

export default function SlugPageSections({
  title,
  description,
  sectionTitle,
  relatedItems = [],
  sectionSlug = "",
  ctaHref = "/contact-us",
  ctaLabel = "Get a Free Quote",
  images = FALLBACK_IMAGES,
  imageSet,
}: SlugPageSectionsProps) {
  const pool = images.length > 0 ? images : FALLBACK_IMAGES;
  const set = imageSet ?? buildPageImageSet(pool, relatedItems);
  const categories = relatedItems.slice(0, 3);

  const uniquePool = [...new Set(pool.filter(Boolean))];
  const projectGalleryImages = [...new Set([...set.projectGrid, ...uniquePool])]
    .filter(Boolean)
    .slice(0, 12);
  const linkGroups = [
    {
      heading: "Products",
      links: relatedItems.slice(0, 4).map((i) => ({ label: i.name, href: `/${sectionSlug}/${i.slug}` })),
    },
    {
      heading: "Services",
      links: [
        { label: "Custom Design", href: ctaHref },
        { label: "Installation", href: ctaHref },
        { label: "Project Management", href: ctaHref },
        { label: "Maintenance", href: ctaHref },
      ],
    },
    {
      heading: "Support",
      links: [
        { label: "Get a Quote", href: ctaHref },
        { label: "Find a Location", href: "/worldwide" },
        { label: "FAQs", href: "/support" },
        { label: "Contact Us", href: "/contact-us" },
      ],
    },
  ];

  return (
    <div className="flex flex-col gap-10 sm:gap-14">

      {/* Section 1 — Portfolio Gallery */}
      <AnimatedSection>
        <div className="flex flex-col gap-6 [column-fill:balance]">
          <h2 className="heading-lg">Our Work in {title}</h2>
          <PortfolioMasonry
            images={set.portfolioGrid}
            title={title}
            showFeatured
            categoryName={title}
            projectCount={pool.length}
         
          />
        </div>
      </AnimatedSection>

      {/* Section 2 — Featured Showcase */}
      <AnimatedSection delay={0.1}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AnimatedItem className="relative min-h-[280px] md:min-h-[360px] bg-soft-cloud overflow-hidden group">
            <Image src={set.featuredMain} alt={`Featured ${title}`} fill className="image-contain" sizes="(max-width: 768px) 100vw, 50vw" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/40 to-transparent flex items-end p-5 sm:p-6 pointer-events-none">
              <div className="pointer-events-auto">
                <h3 className="text-white font-bold text-lg sm:text-xl">{title}</h3>
                <p className="text-white/80 text-sm mt-1 line-clamp-2">{description}</p>
                <Link href={ctaHref} className="inline-block mt-3 text-white font-medium text-sm underline underline-offset-2 transition">
                  Learn more →
                </Link>
              </div>
            </div>
          </AnimatedItem>
          <div className="flex flex-col gap-4">
            {[
              { src: set.featuredCards[0], label: "Custom Design Solutions" },
              { src: set.featuredCards[1], label: "Professional Installation" },
            ].map((card, i) => (
              <AnimatedItem key={card.label} delay={0.15 + i * 0.1} className="relative flex-1 min-h-[160px] bg-soft-cloud overflow-hidden group">
                <Image src={card.src} alt={card.label} fill className="image-contain" sizes="50vw" />
                <div className="absolute inset-x-0 bottom-0 bg-black/50 flex items-end p-4">
                  <span className="text-white font-semibold text-sm sm:text-base">{card.label}</span>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Section 3 — Stats Bar */}
      <AnimatedSection delay={0.05}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-soft-cloud p-5 sm:p-8 border border-hairline">
          {STATS.map((stat, i) => (
            <AnimatedItem key={stat.label} delay={i * 0.1} className="flex flex-col items-center text-center gap-1">
              <Counter value={stat.value} suffix={stat.suffix} />
              <span className="caption-md font-medium">{stat.label}</span>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedSection>

      {/* Section 4 — Category Cards */}
      <AnimatedSection>
        <h2 className="heading-lg mb-5">
          Explore {sectionTitle ?? title} Solutions
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {(categories.length >= 3 ? categories : [
            { name: "Exterior Signage", slug: "exterior" },
            { name: "Interior Décor", slug: "interior" },
            { name: "Custom Graphics", slug: "custom" },
          ]).map((cat, i) => (
            <AnimatedItem key={cat.slug} delay={i * 0.12}>
              <Link
                href={sectionSlug ? `/${sectionSlug}/${cat.slug}` : ctaHref}
                className="group block product-card border border-hairline"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-soft-cloud">
                  <Image
                    src={set.itemThumbnails[cat.slug] ?? set.portfolioGrid[i] ?? set.featuredMain}
                    alt={cat.name}
                    fill
                    className="image-contain"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <div className="p-4 sm:p-5 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="body-strong group-hover:underline transition text-sm sm:text-base">{cat.name}</h3>
                    <p className="caption-sm mt-1 line-clamp-2">Professional solutions tailored to your brand.</p>
                  </div>
                  <span className="shrink-0 w-10 h-10 rounded-full bg-ink text-white border border-ink flex items-center justify-center transition-colors duration-300 group-hover:bg-canvas group-hover:text-ink group-hover:border-hairline">
                    <ArrowIcon />
                  </span>
                </div>
              </Link>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedSection>

      {/* Section 5 — Quick Links Columns */}
      <AnimatedSection>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {linkGroups.map((group, gi) => (
            <AnimatedItem key={group.heading} delay={gi * 0.1}>
              <h3 className="body-strong text-base sm:text-lg mb-3 pb-2 border-b-2 border-ink inline-block">
                {group.heading}
              </h3>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="caption-md hover:text-ink text-sm transition flex items-center gap-2 group">
                      <span className="w-1.5 h-1.5 rounded-full bg-ink opacity-0 group-hover:opacity-100 transition" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedSection>

      {/* Section 6 — Process Steps */}
      <AnimatedSection>
        <h2 className="heading-lg mb-6 sm:mb-8 text-center">How It Works</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative">
          <div className="hidden lg:block absolute top-8 left-[12%] right-[12%] h-px bg-hairline" />
          {PROCESS_STEPS.map((step, i) => (
            <AnimatedItem key={step.step} delay={i * 0.15} className="flex flex-col items-center text-center gap-3 relative z-10">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-ink text-white flex items-center justify-center font-medium text-lg">
                {step.step}
              </div>
              <h3 className="body-strong text-sm sm:text-base">{step.title}</h3>
              <p className="caption-md leading-relaxed">{step.desc}</p>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedSection>

      {/* Section 7 — Project Gallery */}
      <AnimatedSection>
        <div className="bg-soft-cloud border border-hairline p-5 sm:p-8 flex flex-col gap-5 sm:gap-6">
          <div className="max-w-2xl">
            <h2 className="heading-lg mb-2">Project Gallery</h2>
            <p className="body-md text-mute">
              Browse completed {title.toLowerCase()} projects — from design and fabrication to professional installation.
            </p>
          </div>
          <PortfolioMasonry
            images={projectGalleryImages}
            title={title}
            maxImages={12}
          />
          <Link href={ctaHref} className="btn-primary text-sm self-start">
            {ctaLabel}
          </Link>
        </div>
      </AnimatedSection>

      {/* Section 8 — Split Feature */}
      <AnimatedSection direction="left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-10 items-stretch bg-canvas border border-hairline overflow-hidden">
          <div className="relative min-h-[260px] sm:min-h-[320px] bg-soft-cloud flex items-center justify-center">
            <Image src={set.splitFeature} alt={`Why choose ${title}`} fill className="image-contain" sizes="50vw" />
          </div>
          <div className="p-5 sm:p-8 flex flex-col gap-4">
            <h2 className="heading-lg">Why Choose SIGNTRAFFIC for {title}?</h2>
            <p className="body-md text-mute">{description}</p>
            <ul className="flex flex-col gap-2.5">
              {["Expert design team", "Premium materials", "Nationwide installation", "Fast turnaround times"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-ink">
                  <span className="w-5 h-5 rounded-full bg-soft-cloud text-ink flex items-center justify-center text-xs font-medium shrink-0">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <Link href={ctaHref} className="self-start btn-primary text-sm">
              {ctaLabel}
            </Link>
          </div>
        </div>
      </AnimatedSection>

      {/* Section 9 — Testimonial */}
      <AnimatedSection direction="right">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center bg-soft-cloud p-5 sm:p-8 border border-hairline">
          <div className="flex flex-col gap-4">
            <svg className="w-10 h-10 text-hairline" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151C7.563 6.068 6 8.789 6 11h4v10H0z" /></svg>
            <p className="body-md italic">
              &ldquo;SIGNTRAFFIC transformed our storefront with stunning {title.toLowerCase()}. The team was professional, fast, and the results exceeded our expectations.&rdquo;
            </p>
            <div>
              <p className="body-strong text-sm">— Business Owner</p>
              <p className="caption-sm">Verified Customer</p>
            </div>
          </div>
          <div className="relative min-h-[240px] sm:min-h-[280px] bg-soft-cloud flex items-center justify-center">
            <Image src={set.testimonial} alt="Customer testimonial" fill className="image-contain" sizes="50vw" />
          </div>
        </div>
      </AnimatedSection>

      {/* Section 10 — Highlights Bar */}
      <AnimatedSection>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: "🏆", label: "Award Winning", sub: "Industry recognized quality" },
            { icon: "🌎", label: "Global Reach", sub: "10+ locations pan India" },
            { icon: "⚡", label: "Fast Delivery", sub: "Quick turnaround times" },
            { icon: "🛡️", label: "Guaranteed", sub: "100% satisfaction promise" },
          ].map((item, i) => (
            <AnimatedItem key={item.label} delay={i * 0.1}>
              <div className="flex flex-col items-center text-center gap-2 bg-canvas border border-hairline p-4 sm:p-5 transition-colors hover:bg-soft-cloud">
                <span className="text-2xl sm:text-3xl">{item.icon}</span>
                <h3 className="body-strong text-sm">{item.label}</h3>
                <p className="caption-sm">{item.sub}</p>
              </div>
            </AnimatedItem>
          ))}
        </div>
      </AnimatedSection>

      {/* Section 11 — CTA Banner */}
      <AnimatedSection>
        <div className="relative overflow-hidden bg-ink px-6 sm:px-10 py-10 sm:py-14 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="absolute inset-0 opacity-10">
            <Image src={set.ctaBackground} alt="" fill className="object-cover" />
          </div>
          <div className="relative z-10 flex flex-col gap-2 text-center md:text-left">
            <h2 className="text-white heading-xl">
              Ready to Make Your Statement?
            </h2>
            <p className="text-white/70 text-sm sm:text-base max-w-lg">
              Get started with {title} today. Our team is standing by to bring your vision to life.
            </p>
          </div>
          <Link
            href={ctaHref}
            className="relative z-10 shrink-0 btn-outline-on-image w-full sm:w-auto text-center"
          >
            {ctaLabel}
          </Link>
        </div>
      </AnimatedSection>

      {/* Section 12 — Trust / Quality Strip */}
      <AnimatedSection>
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-soft-cloud px-5 sm:px-8 py-5 border border-hairline">
          <p className="caption-md font-medium text-center sm:text-left">
            Trusted by businesses worldwide for premium signage solutions
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            {["ISO Certified", "ADA Compliant", "Licensed & Insured", "Eco-Friendly"].map((badge) => (
              <span key={badge} className="caption-sm bg-canvas px-3 py-1.5 rounded-full border border-hairline">
                {badge}
              </span>
            ))}
          </div>
        </div>
      </AnimatedSection>

    </div>
  );
}
