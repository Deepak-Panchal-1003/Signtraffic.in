// app/[...slug]/page.tsx
// Universal catch-all — handles every nav route on the site

import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import {
  siteData,
  findSection,
  findItem,
  sectionLabels,
} from "@/data/site-data";
import SlugCarousel from "@/app/components/SlugCarousel";
import SlugPageSections from "@/app/components/SlugPageSections";
import UtilityPage from "@/app/components/UtilityPage";
import { getImagesForPage, buildPageImageSet } from "@/data/gallery-data";
import { getDedicatedRouteRedirect, UTILITY_SECTIONS } from "@/data/dedicated-routes";

interface Props {
  params: Promise<{ slug: string[] }>;
}

export async function generateStaticParams() {
  const paths: { slug: string[] }[] = [];

  for (const section of siteData) {
    paths.push({ slug: [section.slug] });
    for (const item of section.items) {
      paths.push({ slug: [section.slug, item.slug] });
    }
  }

  return paths;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const [sectionSlug, itemSlug] = slug;

  if (itemSlug) {
    const result = findItem(sectionSlug, itemSlug);
    if (!result) return {};
    return {
      title: `${result.item.name} | ${result.section.title} | SIGNTRAFFIC`,
      description: result.item.description,
    };
  }

  const section = findSection(sectionSlug);
  if (!section) return {};
  return {
    title: `${section.title} | SIGNTRAFFIC`,
    description: section.description,
  };
}


export default async function UniversalSlugPage({ params }: Props) {
  const { slug } = await params;

  const dedicated = getDedicatedRouteRedirect(slug);
  if (dedicated) redirect(dedicated);

  const [sectionSlug, itemSlug] = slug;

  // ── ITEM PAGE: /exterior-signage/channel-letters ──
  if (itemSlug) {
    const result = findItem(sectionSlug, itemSlug);
    if (!result) notFound();

    const { section, item } = result;
    const sectionLabel = sectionLabels[section.section];

    if (UTILITY_SECTIONS.has(section.section)) {
      return (
        <UtilityPage
          section={section}
          item={item}
          parentHref={`/${section.slug}`}
        />
      );
    }

    const isCareerSection =
      sectionSlug === "franchise" ||
      itemSlug === "franchise-opportunities" ||
      itemSlug === "franchisee-stories" ||
      itemSlug === "why-signtraffic" ||
      itemSlug === "training-support";

    const ctaHref = isCareerSection ? "/careers" : "/contact-us";
    const ctaLabel = isCareerSection ? "Explore Career Opportunities" : "Get a Free Quote";
    const relatedItems = section.items.filter((i) => i.slug !== item.slug);
    const galleryImages = getImagesForPage(item.name, itemSlug, true);
    const imageSet = buildPageImageSet(galleryImages, relatedItems);

    return (
      <main className="w-full">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-8 sm:gap-12">

          <nav className="flex items-center gap-2 text-xs sm:text-sm text-mute flex-wrap">
            <Link href="/" className="hover:text-ink transition">Home</Link>
            <span>/</span>
            <span className="text-mute">{sectionLabel}</span>
            <span>/</span>
            <Link href={`/${section.slug}`} className="hover:text-ink transition">
              {section.title}
            </Link>
            <span>/</span>
            <span className="text-ink font-medium">{item.name}</span>
          </nav>

          <SlugCarousel title={item.name} subtitle={section.title} images={imageSet.carousel} />

          <section className="flex flex-col gap-5 max-w-3xl">
            <p className="text-mute text-base md:text-lg leading-relaxed">
              {item.description}
            </p>
            <p className="text-mute text-sm italic border-l-4 border-red-500 pl-4">
              Products and services may vary by location. Please reach out to your
              local SIGNTRAFFIC center for more information.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 mt-1">
              <Link
                href={ctaHref}
                className="btn-primary text-white font-bold px-6 sm:px-8 py-3 rounded-full transition shadow-md text-center w-full sm:w-auto"
              >
                {ctaLabel}
              </Link>
              <Link
                href={`/${section.slug}`}
                className="text-ink hover:text-ink font-semibold text-sm transition"
              >
                ← Back to {section.title}
              </Link>
            </div>
          </section>

          <SlugPageSections
            title={item.name}
            description={item.description}
            sectionTitle={section.title}
            sectionSlug={section.slug}
            relatedItems={relatedItems}
            ctaHref={ctaHref}
            ctaLabel={ctaLabel}
            images={galleryImages}
            imageSet={imageSet}
          />

          <section>
            <h2 className="text-xl sm:text-2xl font-bold text-ink mb-5">
              More in {section.title}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {section.items
                .filter((i) => i.slug !== item.slug)
                .map((related) => (
                  <Link
                    key={related.slug}
                    href={`/${section.slug}/${related.slug}`}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-hairline bg-canvas px-4 sm:px-5 py-4 shadow-sm hover:shadow-md hover:border-hairline hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <span className="text-ink font-medium text-sm leading-snug group-hover:text-ink transition-colors">
                      {related.name}
                    </span>
                    <span className="shrink-0 w-8 h-8 rounded-full bg-ink group-hover:opacity-80 flex items-center justify-center text-white text-sm font-bold transition">
                      →
                    </span>
                  </Link>
                ))}
            </div>
          </section>

        </div>
      </main>
    );
  }

  // ── SECTION PAGE: /exterior-signage ──
  const section = findSection(sectionSlug);
  if (!section) notFound();

  if (UTILITY_SECTIONS.has(section.section)) {
    return <UtilityPage section={section} />;
  }

  const sectionLabel = sectionLabels[section.section];

  const isCareerSection = sectionSlug === "franchise";
  const sectionCtaHref = isCareerSection ? "/careers" : "/contact-us";
  const sectionCtaLabel = isCareerSection ? "Explore Career Opportunities" : "Get a Free Quote";
  const galleryImages = getImagesForPage(section.title, sectionSlug, false);
  const imageSet = buildPageImageSet(galleryImages, section.items);

  const gridHeading =
    section.section === "products"
      ? "Products in this Category"
      : section.section === "services"
      ? "Our Services"
      : section.section === "about"
      ? "Learn More"
      : section.section === "support"
      ? "Get Help With"
      : "Explore";

  return (
    <main className="w-full">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-8 sm:gap-12">

        <nav className="flex items-center gap-2 text-xs sm:text-sm text-mute flex-wrap">
          <Link href="/" className="hover:text-ink transition">Home</Link>
          <span>/</span>
          <span className="text-mute">{sectionLabel}</span>
          <span>/</span>
          <span className="text-ink font-medium">{section.title}</span>
        </nav>

        <SlugCarousel title={section.title} subtitle={sectionLabel} images={imageSet.carousel} />

        <section className="flex flex-col gap-5 max-w-3xl">
          <p className="text-mute text-base md:text-lg leading-relaxed">
            {section.description}
          </p>
          <p className="text-mute text-sm italic border-l-4 border-red-500 pl-4">
            Products and services may vary by location. Please reach out to your
            local SIGNTRAFFIC center for more information.
          </p>
          <Link
            href={sectionCtaHref}
            className="self-start btn-primary text-white font-bold px-6 sm:px-8 py-3 rounded-full transition shadow-md"
          >
            {sectionCtaLabel}
          </Link>
        </section>

        <SlugPageSections
          title={section.title}
          description={section.description}
          sectionTitle={section.title}
          sectionSlug={section.slug}
          relatedItems={section.items}
          ctaHref={sectionCtaHref}
          ctaLabel={sectionCtaLabel}
          images={galleryImages}
          imageSet={imageSet}
        />

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-ink mb-6">
            {gridHeading}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {section.items.map((item) => (
              <Link
                key={item.slug}
                href={`/${section.slug}/${item.slug}`}
                className="group rounded-xl border border-hairline bg-canvas shadow-sm hover:shadow-lg hover:border-hairline hover:-translate-y-0.5 transition-all duration-200 flex flex-col gap-2 p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-ink font-semibold text-sm leading-snug group-hover:text-ink transition-colors">
                    {item.name}
                  </span>
                  <span className="shrink-0 w-8 h-8 rounded-full bg-ink group-hover:opacity-80 flex items-center justify-center text-white text-sm font-bold transition">
                    →
                  </span>
                </div>
                {item.description && (
                  <p className="text-mute text-xs leading-relaxed line-clamp-2">
                    {item.description}
                  </p>
                )}
              </Link>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
