"use client";

import Link from "next/link";
import AnimatedSection from "./AnimatedSection";

type CTABannerProps = {
  title: string;
  description?: string;
  buttonLabel: string;
  buttonHref: string;
};

export default function CTABanner({ title, description, buttonLabel, buttonHref }: CTABannerProps) {
  return (
    <AnimatedSection direction="up">
      <section className="bg-ink px-6 sm:px-8 py-8 sm:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col gap-2 text-center md:text-left">
          <h3 className="text-white heading-lg">{title}</h3>
          {description && <p className="text-white/70 text-sm">{description}</p>}
        </div>
        <Link
          href={buttonHref}
          className="shrink-0 btn-outline-on-image w-full sm:w-auto text-center"
        >
          {buttonLabel}
        </Link>
      </section>
    </AnimatedSection>
  );
}
