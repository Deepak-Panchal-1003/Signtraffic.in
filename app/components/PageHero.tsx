"use client";

import Link from "next/link";
import { motion } from "motion/react";

type Breadcrumb = { label: string; href?: string };

type PageHeroProps = {
  badge?: string;
  title: string;
  subtitle?: string;
  description?: string;
  breadcrumbs?: Breadcrumb[];
  variant?: "dark" | "light" | "gradient";
};

export default function PageHero({
  badge,
  title,
  subtitle,
  description,
  breadcrumbs,
  variant = "dark",
}: PageHeroProps) {
  const variants = {
    dark: "bg-ink text-white",
    light: "bg-canvas text-ink hairline-bottom",
    gradient: "bg-ink text-white",
  };

  return (
    <section className={`${variants[variant]} px-4 sm:px-6 py-10 sm:py-14 overflow-hidden`}>
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-screen-xl mx-auto flex flex-col gap-4"
      >
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav className="flex items-center gap-2 text-xs sm:text-sm flex-wrap caption-md">
            {breadcrumbs.map((crumb, i) => (
              <span key={crumb.label} className="flex items-center gap-2">
                {i > 0 && <span>/</span>}
                {crumb.href ? (
                  <Link href={crumb.href} className="link-md text-mute hover:text-ink">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={variant === "light" ? "text-ink font-medium" : "text-white font-medium"}>
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}
        {badge && (
          <motion.span
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1, duration: 0.4 }}
            className="caption-sm uppercase tracking-widest text-mute"
          >
            {badge}
          </motion.span>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.5 }}
          className="heading-xl max-w-3xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className={`heading-lg max-w-2xl ${variant === "light" ? "text-ink" : "text-white/90"}`}
          >
            {subtitle}
          </motion.p>
        )}
        {description && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className={`body-md max-w-2xl ${variant === "light" ? "text-mute" : "text-white/70"}`}
          >
            {description}
          </motion.p>
        )}
      </motion.div>
    </section>
  );
}
