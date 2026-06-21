"use client";

import Link from "next/link";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import AnimatedSection, { AnimatedItem } from "@/app/components/AnimatedSection";
import CTABanner from "@/app/components/CTABanner";
import type { SiteItem, SiteSection } from "@/data/site-data";
import { sectionLabels } from "@/data/site-data";
import { getNavItemHref } from "@/data/dedicated-routes";

type UtilityPageProps = {
  section: SiteSection;
  item?: SiteItem;
  parentHref?: string;
};

const ACTION_CARDS: Record<string, { title: string; desc: string; href: string }[]> = {
  "order-status": [
    { title: "Contact Support", desc: "Have your order number ready when you reach out.", href: "/contact-us" },
    { title: "Call Your Center", desc: "Your local SIGNTRAFFIC can look up order details.", href: "/worldwide" },
  ],
  "returns-refunds": [
    { title: "Start a Return", desc: "Contact your local center to begin a return request.", href: "/contact-us" },
    { title: "Read FAQs", desc: "Common questions about orders and policies.", href: "/faq" },
  ],
  "file-preparation": [
    { title: "Request a Template", desc: "Ask your local center for size-specific templates.", href: "/contact-us" },
    { title: "Get a Quote", desc: "Share your artwork for a project estimate.", href: "/contact-us" },
  ],
  templates: [
    { title: "Contact Your Center", desc: "Templates vary by product — your local team can help.", href: "/contact-us" },
    { title: "File Preparation", desc: "Review artwork guidelines before submitting files.", href: "/resources/file-preparation" },
  ],
  "sizing-guides": [
    { title: "Talk to an Expert", desc: "Get recommendations for the right sign dimensions.", href: "/contact-us" },
    { title: "Browse Products", desc: "Explore signage options for your business.", href: "/products" },
  ],
  "material-specs": [
    { title: "Request Specs", desc: "Your local center can provide material data sheets.", href: "/contact-us" },
    { title: "Get a Quote", desc: "Discuss substrate and finish options for your project.", href: "/contact-us" },
  ],
};

const EXTRA_COPY: Record<string, string> = {
  "order-status": "To check on your order, contact the SIGNTRAFFIC center that processed your project. Please have your order number or business name ready so our team can assist you quickly.",
  "returns-refunds": "Return and refund policies may vary by location and product type. Contact the SIGNTRAFFIC center that fulfilled your order for specific guidance.",
  "file-preparation": "For best print results, submit high-resolution artwork in PDF, AI, or EPS format with outlined fonts and embedded images. Your local center can review files before production.",
  templates: "SIGNTRAFFIC offers downloadable templates for common sign sizes. Contact your local center for templates matched to your specific product and dimensions.",
  "sizing-guides": "Sign dimensions depend on viewing distance, mounting location, and local codes. Our consultants help you choose sizes that maximize visibility and compliance.",
  "material-specs": "We work with aluminum, acrylic, PVC, vinyl, LED modules, and more. Material selection depends on indoor/outdoor use, durability needs, and budget.",
};

export default function UtilityPage({ section, item, parentHref }: UtilityPageProps) {
  const isItem = Boolean(item);
  const title = item?.name ?? section.title;
  const description = item?.description ?? section.description ?? "";
  const sectionLabel = sectionLabels[section.section];
  const breadcrumbs = [
    { label: "Home", href: "/" },
    ...(section.section === "support"
      ? [{ label: "Support", href: "/support" }]
      : section.section === "about"
      ? [{ label: "About", href: "/about" }]
      : [{ label: sectionLabel }]),
    ...(isItem && parentHref ? [{ label: section.title, href: parentHref }] : []),
    ...(isItem ? [{ label: title }] : [{ label: title }]),
  ];

  const actions = item ? ACTION_CARDS[item.slug] : undefined;
  const extraCopy = item ? EXTRA_COPY[item.slug] : undefined;

  return (
    <>
      <PageHero
        badge={section.section === "support" ? "Help & Support" : sectionLabel}
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
        variant="gradient"
      />
      <PageShell>
        {extraCopy && (
          <AnimatedSection>
            <p className="body-md text-mute max-w-3xl -mt-2">{extraCopy}</p>
          </AnimatedSection>
        )}

        {actions && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {actions.map((card, i) => (
              <AnimatedItem key={card.href + card.title} delay={i * 0.1}>
                <Link
                  href={card.href}
                  className="block border border-hairline bg-canvas p-5 transition-colors group hover:bg-soft-cloud"
                >
                  <h3 className="body-strong group-hover:underline transition">{card.title}</h3>
                  <p className="caption-md mt-1">{card.desc}</p>
                </Link>
              </AnimatedItem>
            ))}
          </div>
        )}

        {section.items.length > 0 && (
          <AnimatedSection>
            <section>
            <h2 className="heading-lg mb-4">
              {isItem ? `More in ${section.title}` : `Browse ${section.title}`}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {section.items
                .filter((i) => !item || i.slug !== item.slug)
                .map((related) => {
                  const href = getNavItemHref(section.slug, related.slug);
                  return (
                    <Link
                      key={related.slug}
                      href={href}
                      className="group border border-hairline bg-canvas px-5 py-4 transition flex items-center justify-between gap-3 hover:bg-soft-cloud"
                    >
                      <div>
                        <span className="body-strong text-sm group-hover:underline transition">{related.name}</span>
                        {related.description && (
                          <p className="caption-sm mt-1 line-clamp-2">{related.description}</p>
                        )}
                      </div>
                      <span className="shrink-0 w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center text-sm font-medium">→</span>
                    </Link>
                  );
                })}
            </div>
          </section>
          </AnimatedSection>
        )}

        <CTABanner
          title="Need personalized help?"
          description="Our team is ready to answer your questions and get your project started."
          buttonLabel="Contact Us"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
