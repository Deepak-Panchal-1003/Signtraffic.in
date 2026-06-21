import Image from "next/image";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import CTABanner from "@/app/components/CTABanner";
import Worldwidesection from "../components/worldwidesection";
import { galleryCategories } from "@/data/gallery-data";

const allImages = galleryCategories.flatMap((c) => c.images);

const countries = [
  { name: "United States", slug: "united-states" },
  { name: "Australia", slug: "australia" },
  { name: "Canada", slug: "canada" },
  { name: "Chile", slug: "chile" },
  { name: "Dominican Republic", slug: "dominican-republic" },
  { name: "Grand Cayman", slug: "grand-cayman" },
  { name: "Malta", slug: "malta" },
  { name: "Puerto Rico", slug: "puerto-rico" },
  { name: "United Kingdom", slug: "united-kingdom" },
];

export default function Worldwide() {
  return (
    <>
      <PageHero
        badge="Global Network"
        title="SIGNTRAFFIC Worldwide"
        description="SIGNTRAFFIC International is a global leader in visual communications and signage solutions, operating through independently owned and operated centers across multiple countries."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Worldwide" },
        ]}
        variant="gradient"
      />

      <PageShell>
        <div className="flex flex-col gap-4 -mt-4">
          <p className="text-mute text-base leading-relaxed">
            Whether you want banners, building signs, vehicle graphics, or indoor and outdoor signage, SIGNTRAFFIC uses advanced design and production technology to create high-impact visuals that help businesses communicate effectively and grow their brand.
          </p>
          <h3 className="text-lg font-bold text-ink">
            Looking for a SIGNTRAFFIC Near You? Visit Our International Websites:
          </h3>
          <p className="text-sm text-mute leading-relaxed italic border-l-4 border-red-500 pl-4">
            Please note: Clicking on any international link may take you to a separate website that follows different privacy policies, cookie policies, and local regulations depending on the country.
          </p>
        </div>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-ink mb-2 text-center">Our Global Presence</h2>
          <p className="text-mute text-center max-w-2xl mx-auto mb-8 text-sm sm:text-base">
            SIGNTRAFFIC International provides signage and visual communication solutions across the globe including USA, Canada, UK, Australia and more.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {countries.map((country, i) => (
              <div
                key={country.slug}
                className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden shadow-lg cursor-pointer"
              >
                <Image
                  src={allImages[i % allImages.length]}
                  alt={country.name}
                  fill
                  className="object-cover group-hover:scale-110 transition duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-0 p-5 text-white">
                  <h3 className="text-xl font-bold">{country.name}</h3>
                  <div className="h-1 w-12 bg-red-500 mt-2 group-hover:w-20 transition-all duration-300" />
                  <p className="text-sm mt-2 opacity-0 group-hover:opacity-100 transition">Explore Locations →</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <Worldwidesection />

        <CTABanner
          title="Find your local SIGNTRAFFIC"
          description="Connect with a center near you for personalized signage solutions."
          buttonLabel="Contact Us"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
