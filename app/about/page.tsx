"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import CTABanner from "@/app/components/CTABanner";
import ArticlesSection from "../components/Article";
import ProductsTimeline from "../components/ProductsTimeline";
import SolutionsCarousel from "../components/SolutionsCarousel";
import { getGalleryBySlug } from "@/data/gallery-data";

const HERO_IMAGE = getGalleryBySlug("building-signs")?.images[0] ?? "/cro1.jpg";

const aboutLinks = [
  { name: "SIGNTRAFFIC Cares", slug: "our-company/signtraffic-cares" },
  { name: "Meet Our Leadership Team", slug: "our-company/leadership-team" },
  { name: "Community Involvement", slug: "our-company/community-involvement" },
  { name: "Franchise Opportunities", slug: "franchise-opportunities" },
  { name: "Why SIGNTRAFFIC", slug: "franchise/why-signtraffic" },
  { name: "Training & Support", slug: "franchise/training-support" },
  { name: "Franchisee Stories", slug: "franchise/franchisee-stories" },
];

const services = [
  "Custom banners, signs, and graphics, exhibits and displays, digital displays, and more",
  "Content development, including a targeted content strategy",
  "Installation of interior and exterior signage",
  "Graphic design to bring your visual communications to life",
  "Project management from start to finish",
  "Survey and permitting to obtain permits and ensure compliance with local laws",
  "Shipping and storage for your signage",
];

export default function AboutPage() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <PageHero
        badge="About Us"
        title="About SIGNTRAFFIC®"
        subtitle="Your Goals. Our Expertise. A Powerful Visual Statement."
        description="At SIGNTRAFFIC, we're here to help you Make Your Statement™. Whether you're looking to elevate your brand or start from scratch, our experienced team guides your project from concept to completion."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        variant="gradient"
      />

      <PageShell>
        <div className="relative w-full aspect-[21/7] rounded-2xl overflow-hidden shadow-md -mt-4">
          <Image src={HERO_IMAGE} alt="SIGNTRAFFIC signage" fill className="object-cover" sizes="100vw" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-ink/60 to-transparent" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <p className="text-mute text-base md:text-lg leading-relaxed">
              Our brand shines when yours does. With 40 years of experience and over 780 centers, your brand is in trusted hands with SIGNTRAFFIC. We are your go-to for visual solutions that will make your idea stand out and get noticed.
            </p>

            <div className="border-2 border-blue-900 rounded-xl px-5 py-4 bg-blue-50/50">
              <p className="text-blue-900 font-semibold text-sm sm:text-base leading-relaxed">
                Your success is our starting point. We build visual strategies to help you achieve more than you thought possible.{" "}
                <Link href="/contact-us" className="underline hover:text-ink transition">Find your local SIGNTRAFFIC</Link> to get started.
              </p>
            </div>

            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-ink mb-3">Your Partner in Visual Communications</h2>
              <p className="text-mute text-base leading-relaxed">
                When you partner with SIGNTRAFFIC, we help you solve your most pressing visual communication challenges. We start with your goals—whether it&apos;s building brand awareness, launching a new product, or increasing your visibility—and develop a comprehensive strategy to meet them.
              </p>
            </div>

            <div>
              <h3 className="text-lg sm:text-xl font-bold text-ink mb-3">Our services include:</h3>
              <ul className="flex flex-col gap-2">
                {services.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-mute text-sm sm:text-base">
                    <span className="mt-2 w-2 h-2 rounded-full bg-ink shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {expanded && (
              <div className="flex flex-col gap-4 text-mute text-base leading-relaxed">
                <div>
                  <h2 className="text-xl font-bold text-ink mb-2">Why Choose SIGNTRAFFIC?</h2>
                  <p>For over four decades, SIGNTRAFFIC has been the trusted partner for businesses of all sizes. Our nationwide network of centers means expert help is always close by.</p>
                </div>
                <div>
                  <h2 className="text-xl font-bold text-ink mb-2">Our Commitment to Quality</h2>
                  <p>Every project is backed by rigorous quality checks, certified installers, and materials sourced to last. We stand behind our work and are with you long after installation.</p>
                </div>
              </div>
            )}

            <button
              onClick={() => setExpanded(!expanded)}
              className="self-start flex items-center gap-2 border border-hairline rounded-xl px-5 py-3 text-ink font-semibold text-sm hover:bg-soft-cloud transition"
            >
              {expanded ? "Read Less" : "Read More"}
              <svg className={`w-4 h-4 transition-transform ${expanded ? "rotate-180" : ""}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          <aside className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-[#1a7ec8] rounded-2xl p-6 text-white">
              <h2 className="font-bold text-lg mb-4">About Us</h2>
              <ul className="flex flex-col gap-2.5">
                {aboutLinks.map((link) => (
                  <li key={link.slug}>
                    <Link href={`/${link.slug}`} className="text-sm underline hover:text-red-200 transition">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link href="/products" className="bg-ink rounded-xl p-4 flex flex-col justify-between min-h-[140px] hover:opacity-80 transition group">
                <svg className="w-7 h-7 text-white/80" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 3.487L20.5 7.125 9.207 18.418a4.5 4.5 0 01-1.885 1.12l-3.323.945.945-3.323a4.5 4.5 0 011.12-1.885L16.862 3.487z" />
                </svg>
                <div>
                  <p className="text-white font-bold text-xs leading-snug mb-2">Custom Signs for Every Situation</p>
                  <span className="text-white/90 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Explore Products →</span>
                </div>
              </Link>
              <Link href="/franchise/franchisee-stories" className="bg-ink rounded-xl p-4 flex flex-col justify-between min-h-[140px] hover:opacity-80 transition group">
                <svg className="w-7 h-7 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                </svg>
                <div>
                  <p className="text-white font-bold text-xs leading-snug mb-2">Transforming Communications</p>
                  <span className="text-white/90 text-xs font-semibold flex items-center gap-1 group-hover:gap-2 transition-all">Customer Stories →</span>
                </div>
              </Link>
            </div>
          </aside>
        </div>

        <ProductsTimeline />
        <SolutionsCarousel />
        <ArticlesSection />

        <CTABanner
          title="Ready to Make Your Statement?"
          description="Find the SIGNTRAFFIC location ready to bring your vision to life."
          buttonLabel="Find Your SIGNTRAFFIC"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
