import Image from "next/image";
import Link from "next/link";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import CTABanner from "@/app/components/CTABanner";
import ProductsCarousel from "../components/Productcarousel";
import { galleryCategories } from "@/data/gallery-data";

const franchiseModels = [
  { title: "Become a SIGNTRAFFIC Franchisee", desc: "Start a new franchise location with full training and support.", image: galleryCategories[0].images[0] },
  { title: "Convert Your Current Sign Business", desc: "Transform your existing sign shop into a SIGNTRAFFIC center.", image: galleryCategories[1].images[0] },
  { title: "Co-Brand Your Business", desc: "Partner with SIGNTRAFFIC while keeping your local identity.", image: galleryCategories[2].images[0] },
  { title: "International Master Franchise", desc: "Expand SIGNTRAFFIC into new international markets.", image: galleryCategories[3].images[0] },
];

const benefits = [
  { title: "12+ Years", subtitle: "of Proven History" },
  { title: "Strong Brand", subtitle: "Name Recognition" },
  { title: "$29 Billion", subtitle: "Industry Leader" },
  { title: "Top Rated", subtitle: "B2B Brand" },
];

export default function FranchiseOpportunitiesPage() {
  return (
    <>
      <PageHero
        badge="Franchise"
        title="Discover a Franchise Model That Best Suits You"
        description="As a growing $29 billion industry, signage and graphics will be in demand as long as businesses need to be seen. SIGNTRAFFIC offers entrepreneurs an opportunity to meet that growing demand."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Franchise Opportunities" },
        ]}
        variant="gradient"
      />

      <PageShell>
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-ink mb-6 text-center">Choose Your Path</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {franchiseModels.map((model) => (
              <div key={model.title} className="rounded-2xl border border-hairline bg-canvas shadow-sm hover:shadow-lg transition overflow-hidden flex flex-col">
                <div className="relative h-44 w-full">
                  <Image src={model.image} alt={model.title} fill className="object-cover" sizes="25vw" />
                </div>
                <div className="p-4 flex flex-col gap-2 flex-1">
                  <h3 className="font-bold text-blue-900 text-sm leading-snug">{model.title}</h3>
                  <p className="text-mute text-xs leading-relaxed">{model.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-blue-50 border border-blue-100 p-6 sm:p-8">
          <h2 className="text-2xl font-bold text-blue-900 mb-2">SIGNTRAFFIC Sign & Graphics Franchise Opportunity</h2>
          <div className="flex flex-col gap-4 text-ink text-sm sm:text-base leading-relaxed">
            <p>
              As a growing $29 billion industry, signage and graphics will be in demand as long as businesses need to be seen. SIGNTRAFFIC will be there to create captivating, high-performing visuals for businesses around the world—and you can be a part of it.
            </p>
            <p>
              Since opening our business model in 1985, we have grown into one of the most highly trusted names in the franchise industry. We have 120+ corporate employees serving 775+ locations—that&apos;s over a 1:6 ratio for supporting franchisees.
            </p>
            <p>
              Our dedication to franchisee success is why our company&apos;s key strategic objectives center on increasing franchisee center sales and profitability. It&apos;s also why we&apos;ve won awards for our level of franchisee satisfaction.
            </p>
          </div>
        </section>

        <ProductsCarousel />

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-ink mb-6 text-center">Why SIGNTRAFFIC?</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 sm:gap-6">
            {benefits.map((b) => (
              <div key={b.title} className="rounded-xl border border-hairline bg-canvas p-5 text-center hover:border-hairline hover:shadow-md transition">
                <p className="font-bold text-blue-700 text-lg">{b.title}</p>
                <p className="text-mute text-sm mt-1">{b.subtitle}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-2xl bg-soft-cloud border border-hairline p-6 sm:p-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl sm:text-3xl font-bold text-blue-900">Get Started</h2>
            <p className="mt-2 text-mute text-sm sm:text-base">
              Complete the form below to get started toward owning your own business.
            </p>
          </div>
          <form className="max-w-2xl mx-auto space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-mute uppercase tracking-wide mb-1.5">First Name <span className="text-sale">*</span></label>
                <input type="text" required className="w-full border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-700 bg-canvas" />
              </div>
              <div>
                <label className="block text-xs font-bold text-mute uppercase tracking-wide mb-1.5">Last Name <span className="text-sale">*</span></label>
                <input type="text" required className="w-full border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-700 bg-canvas" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-mute uppercase tracking-wide mb-1.5">Email <span className="text-sale">*</span></label>
                <input type="email" required className="w-full border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-700 bg-canvas" />
              </div>
              <div>
                <label className="block text-xs font-bold text-mute uppercase tracking-wide mb-1.5">Phone <span className="text-sale">*</span></label>
                <input type="tel" required className="w-full border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-700 bg-canvas" />
              </div>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-mute uppercase tracking-wide mb-1.5">City <span className="text-sale">*</span></label>
                <input type="text" required className="w-full border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-700 bg-canvas" />
              </div>
              <div>
                <label className="block text-xs font-bold text-mute uppercase tracking-wide mb-1.5">State <span className="text-sale">*</span></label>
                <input type="text" required className="w-full border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-700 bg-canvas" />
              </div>
              <div>
                <label className="block text-xs font-bold text-mute uppercase tracking-wide mb-1.5">ZIP <span className="text-sale">*</span></label>
                <input type="text" required className="w-full border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-700 bg-canvas" />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-mute uppercase tracking-wide mb-1.5">Type of Inquiry <span className="text-sale">*</span></label>
              <select required className="w-full border border-hairline rounded-xl px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-blue-700 bg-canvas text-ink">
                <option value="">Select an Option</option>
                <option>Become a Franchisee</option>
                <option>Convert Existing Business</option>
                <option>Co-Brand My Business</option>
                <option>Master Franchise Opportunity</option>
              </select>
            </div>
            <button type="submit" className="w-full sm:w-auto bg-ink text-white px-10 py-4 rounded-xl font-semibold transition">
              Get Started
            </button>
          </form>
        </section>

        <CTABanner
          title="Have questions about franchising?"
          description="Our franchise development team is ready to help you explore opportunities."
          buttonLabel="Contact Us"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
