import Link from "next/link";
import SlugCarousel from "@/app/components/SlugCarousel";
import SlugPageSections from "@/app/components/SlugPageSections";
import { getImagesForPage, buildPageImageSet } from "@/data/gallery-data";

const industryMap: Record<string, string> = {
  "automotive": "Automotive",
  "accounting-services": "Accounting Services",
  "advertising-agencies": "Advertising Agencies",
  "agriculture": "Agriculture",
  "architects-and-engineers": "Architects and Engineers",
  "athletic-organizations": "Athletic Organizations",
  "banks-credit-unions-and-financial-services": "Banks, Credit Unions and Financial Services",
  "boat-signs-lettering-and-graphics": "Boat Signs, Lettering, and Graphics",
  "business-signs-services": "Business Signs & Services",
  "conventions": "Conventions",
  "construction": "Construction",
  "entertainment": "Entertainment",
  "event-planning": "Event Planning",
  "fleet-graphics-and-wraps": "Fleet Graphics and Wraps",
  "casinos-and-gaming": "Casinos and Gaming",
  "government": "Government",
  "home-services": "Home Services",
  "landscaping": "Landscaping",
  "lawyers-and-legal-services": "Lawyers and Legal Services",
  "hospitals-and-healthcare": "Hospitals and Healthcare",
  "hotels-motels-and-resorts": "Hotels, Motels and Resorts",
  "manufacturing": "Manufacturing",
  "museums": "Museums",
  "organizations-general": "Organizations (General)",
  "personal-services": "Personal Services",
  "property-management": "Property Management",
  "real-estate": "Real Estate",
  "religious-organizations": "Religious Organizations",
  "restaurants-and-bars": "Restaurants and Bars",
  "retail-and-promotional-signs": "Retail and Promotional Signs",
  "schools-and-education": "Schools and Education",
  "utility-companies": "Utility Companies",
  "warehouses": "Warehouses",
  "wholesale-signs-and-printing": "Wholesale Signs and Printing",
};

export default async function IndustryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = industryMap[slug] ?? slug.replace(/-/g, " ");
  const description = `SIGNTRAFFIC provides custom signage and visual solutions tailored for the ${name} industry. From exterior signage to digital displays, our expert team will help your business communicate its message effectively.`;
  const galleryImages = getImagesForPage(name, slug, false);
  const imageSet = buildPageImageSet(galleryImages);

  return (
    <main className="w-full">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 py-8 sm:py-12 flex flex-col gap-8 sm:gap-12">
        <nav className="flex items-center gap-2 text-xs sm:text-sm text-mute flex-wrap">
          <Link href="/" className="hover:text-ink transition">Home</Link>
          <span>/</span>
          <Link href="/explore" className="hover:text-ink transition">Explore</Link>
          <span>/</span>
          <span className="text-ink font-medium">{name}</span>
        </nav>

        <SlugCarousel title={name} subtitle="Industries We Serve" images={imageSet.carousel} />

        <section className="max-w-3xl flex flex-col gap-5">
          <p className="text-mute text-base md:text-lg leading-relaxed">{description}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/contact-us"
              className="btn-primary text-white font-bold px-6 sm:px-8 py-3 rounded-full transition shadow-md text-center"
            >
              Get a Free Quote
            </Link>
            <Link
              href="/explore"
              className="text-ink hover:text-ink font-semibold text-sm transition text-center py-3"
            >
              ← Explore All Industries
            </Link>
          </div>
        </section>

        <SlugPageSections
          title={name}
          description={description}
          sectionTitle="Industries"
          ctaHref="/contact-us"
          ctaLabel="Get a Free Quote"
          images={galleryImages}
          imageSet={imageSet}
        />
      </div>
    </main>
  );
}
