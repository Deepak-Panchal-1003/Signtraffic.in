"use client";

import Link from "next/link";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";

type QuickLink = { label: string; href: string; desc: string };

export default function AnimatedQuickLinks({ links }: { links: QuickLink[] }) {
  return (
    <AnimatedSection>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {links.map((link, i) => (
          <AnimatedItem key={link.href} delay={i * 0.08}>
            <Link
              href={link.href}
              className="block border border-hairline bg-canvas p-5 transition-colors group hover:bg-soft-cloud"
            >
              <h3 className="body-strong group-hover:underline transition text-sm">{link.label}</h3>
              <p className="caption-sm mt-1">{link.desc}</p>
            </Link>
          </AnimatedItem>
        ))}
      </div>
    </AnimatedSection>
  );
}
