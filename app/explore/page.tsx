import Link from "next/link";
import Image from "next/image";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import CTABanner from "@/app/components/CTABanner";
import { getImageForItem } from "@/data/gallery-data";

const industries = [
  { name: "Healthcare", slug: "industries/hospitals-and-healthcare", description: "Wayfinding, compliance, and patient-centered signage." },
  { name: "Education", slug: "industries/schools-and-education", description: "Campus identity, safety, and event signage." },
  { name: "Retail", slug: "industries/retail-and-promotional-signs", description: "Promotional, seasonal, and brand signage for retailers." },
  { name: "Corporate", slug: "industries/business-signs-services", description: "Office branding, lobbies, and executive suite signage." },
  { name: "Hospitality", slug: "industries/hotels-motels-and-resorts", description: "Guest experience signage for hotels and restaurants." },
  { name: "Real Estate", slug: "industries/real-estate", description: "Property signs, riders, and open house displays." },
];

const solutions = [
  { name: "Wayfinding", slug: "solutions/wayfinding", description: "Intuitive directional systems for large spaces and campuses." },
  { name: "Safety & Compliance", slug: "solutions/safety-compliance", description: "ADA, OSHA, and code-compliant signage programs." },
  { name: "Branding & Identity", slug: "solutions/branding-identity", description: "Cohesive visual identity applied across every touchpoint." },
  { name: "Events & Promotions", slug: "solutions/events-promotions", description: "Full-service event signage from concept to teardown." },
];

export default function ExplorePage() {
  return (
    <>
      <PageHero
        badge="Explore"
        title="Explore Possibilities"
        description="There are a million and one possibilities to power your business visibility. Explore our full range of signage solutions tailored to your industry and goals."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Explore" },
        ]}
        variant="gradient"
      />

      <PageShell>
        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-ink">By Industry</h2>
            <Link href="/industries" className="text-sm font-semibold text-ink hover:underline">View All Industries →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {industries.map((industry) => {
              const slug = industry.slug.split("/").pop() ?? industry.slug;
              const image = getImageForItem(slug);
              return (
                <Link
                  key={industry.slug}
                  href={`/${industry.slug}`}
                  className="group rounded-2xl border border-hairline bg-canvas shadow-sm hover:shadow-lg hover:border-hairline transition overflow-hidden"
                >
                  {image && (
                    <div className="relative h-36 w-full">
                      <Image src={image} alt={industry.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="33vw" />
                    </div>
                  )}
                  <div className="p-5 flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-ink group-hover:text-ink transition">{industry.name}</h3>
                      <span className="w-8 h-8 rounded-full bg-ink group-hover:opacity-80 flex items-center justify-center text-white text-sm font-bold transition shrink-0">→</span>
                    </div>
                    <p className="text-mute text-sm leading-relaxed">{industry.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <section>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <h2 className="text-xl sm:text-2xl font-bold text-ink">By Solution</h2>
            <Link href="/solutions" className="text-sm font-semibold text-ink hover:underline">View All Solutions →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {solutions.map((solution) => {
              const image = getImageForItem(solution.slug.split("/").pop() ?? solution.slug);
              return (
                <Link
                  key={solution.slug}
                  href={`/${solution.slug}`}
                  className="group rounded-2xl border border-hairline bg-canvas shadow-sm hover:shadow-lg hover:border-hairline transition overflow-hidden flex flex-col sm:flex-row"
                >
                  {image && (
                    <div className="relative w-full sm:w-40 h-32 sm:h-auto shrink-0">
                      <Image src={image} alt={solution.name} fill className="object-cover" sizes="200px" />
                    </div>
                  )}
                  <div className="p-5 flex flex-col gap-2 flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-ink group-hover:text-ink transition">{solution.name}</h3>
                      <span className="w-8 h-8 rounded-full bg-ink flex items-center justify-center text-white text-sm font-bold shrink-0">→</span>
                    </div>
                    <p className="text-mute text-sm leading-relaxed">{solution.description}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <CTABanner
          title="Not sure where to start?"
          description="Our experts will find the right solution for your business."
          buttonLabel="Get a Free Consultation"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
