import Link from "next/link";
import Image from "next/image";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import CTABanner from "@/app/components/CTABanner";
import Support from "../components/Support";
import { getGalleryBySlug } from "@/data/gallery-data";

import { getNavItemHref } from "@/data/dedicated-routes";

function itemHref(sectionSlug: string, itemSlug: string): string {
  return getNavItemHref(sectionSlug, itemSlug);
}

const supportCategories = [
  {
    title: "Customer Support",
    slug: "customer-support",
    description: "We're here to help every step of the way.",
    image: getGalleryBySlug("faqs")?.images[0] ?? getGalleryBySlug("aluminium-modular-signs")?.images[0],
    items: [
      { name: "FAQs", slug: "faqs" },
      { name: "Contact Us", slug: "contact-us" },
      { name: "Order Status", slug: "order-status" },
      { name: "Returns & Refunds", slug: "returns-refunds" },
    ],
  },
  {
    title: "Resources",
    slug: "resources",
    description: "Tools and guides to prepare your files and plan your project.",
    image: getGalleryBySlug("file-preparation")?.images[0] ?? getGalleryBySlug("brand-display-products")?.images[0],
    items: [
      { name: "File Preparation", slug: "file-preparation" },
      { name: "Templates", slug: "templates" },
      { name: "Sizing Guides", slug: "sizing-guides" },
      { name: "Material Specs", slug: "material-specs" },
    ],
  },
];

export default function SupportPage() {
  return (
    <>
      <PageHero
        badge="Help & Support"
        title="Your Resource for Sign Tips & Information"
        description="Knowledge is power. SIGNTRAFFIC provides comprehensive information to help you become more educated about sign design, materials, and installation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Support" },
        ]}
        variant="gradient"
      />

      <PageShell>
        <div className="rounded-2xl border border-blue-200 bg-blue-50 px-5 sm:px-6 py-4 text-center">
          <p className="text-blue-800 text-sm sm:text-base">
            Make SIGNTRAFFIC your single source for sign tips and solutions.{" "}
            <Link href="/contact-us" className="font-semibold underline hover:text-blue-900">Find your local SIGNTRAFFIC</Link> to get started, or browse our{" "}
            <Link href="/faq" className="font-semibold underline hover:text-blue-900">FAQ page</Link>.
          </p>
        </div>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-ink mb-6">What Can We Help You With?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {supportCategories.map((cat) => (
              <div key={cat.slug} className="rounded-2xl border border-hairline bg-canvas shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col">
                {cat.image && (
                  <div className="relative h-40 w-full">
                    <Image src={cat.image} alt={cat.title} fill className="object-cover" sizes="50vw" />
                  </div>
                )}
                <div className="p-5 sm:p-6 flex flex-col gap-3 flex-1">
                  <h3 className="text-lg font-bold text-ink">{cat.title}</h3>
                  <p className="text-mute text-sm leading-relaxed">{cat.description}</p>
                  <ul className="flex flex-col gap-2 mt-1">
                    {cat.items.map((item) => (
                      <li key={item.slug}>
                        <Link href={itemHref(cat.slug, item.slug)} className="flex items-center gap-2 text-sm text-ink hover:text-ink transition">
                          <span className="w-1.5 h-1.5 rounded-full bg-ink shrink-0" />
                          {item.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={`/${cat.slug}`} className="flex items-center justify-between px-5 py-4 bg-soft-cloud border-t border-hairline hover:bg-red-50 transition group">
                  <span className="text-sm font-semibold text-ink group-hover:text-ink">View All {cat.title}</span>
                  <span className="w-8 h-8 rounded-full bg-ink text-white flex items-center justify-center text-sm font-bold">→</span>
                </Link>
              </div>
            ))}
          </div>
        </section>

        <Support />

        <CTABanner
          title="Still need help?"
          description="Our team is ready to answer your questions and get you started."
          buttonLabel="Contact Us"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
