"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import CTABanner from "@/app/components/CTABanner";
import ProductsTimeline from "../components/ProductsTimeline";
import { getImageForItem } from "@/data/gallery-data";

const industries = [
  { name: "Automotive", slug: "automotive" },
  { name: "Accounting Services", slug: "accounting-services" },
  { name: "Advertising Agencies", slug: "advertising-agencies" },
  { name: "Agriculture", slug: "agriculture" },
  { name: "Architects and Engineers", slug: "architects-and-engineers" },
  { name: "Athletic Organizations", slug: "athletic-organizations" },
  { name: "Banks, Credit Unions and Financial Services", slug: "banks-credit-unions-and-financial-services" },
  { name: "Boat Signs, Lettering, and Graphics", slug: "boat-signs-lettering-and-graphics" },
  { name: "Business Signs & Services", slug: "business-signs-services" },
  { name: "Conventions", slug: "conventions" },
  { name: "Construction", slug: "construction" },
  { name: "Entertainment", slug: "entertainment" },
  { name: "Event Planning", slug: "event-planning" },
  { name: "Fleet Graphics and Wraps", slug: "fleet-graphics-and-wraps" },
  { name: "Casinos and Gaming", slug: "casinos-and-gaming" },
  { name: "Government", slug: "government" },
  { name: "Home Services", slug: "home-services" },
  { name: "Landscaping", slug: "landscaping" },
  { name: "Lawyers and Legal Services", slug: "lawyers-and-legal-services" },
  { name: "Hospitals and Healthcare", slug: "hospitals-and-healthcare" },
  { name: "Hotels, Motels and Resorts", slug: "hotels-motels-and-resorts" },
  { name: "Manufacturing", slug: "manufacturing" },
  { name: "Museums", slug: "museums" },
  { name: "Organizations (General)", slug: "organizations-general" },
  { name: "Personal Services", slug: "personal-services" },
  { name: "Property Management", slug: "property-management" },
  { name: "Real Estate", slug: "real-estate" },
  { name: "Religious Organizations", slug: "religious-organizations" },
  { name: "Restaurants and Bars", slug: "restaurants-and-bars" },
  { name: "Retail and Promotional Signs", slug: "retail-and-promotional-signs" },
  { name: "Schools and Education", slug: "schools-and-education" },
  { name: "Utility Companies", slug: "utility-companies" },
  { name: "Warehouses", slug: "warehouses" },
  { name: "Wholesale Signs and Printing", slug: "wholesale-signs-and-printing" },
];

const productCategories = [
  { name: "Exterior Signage", slug: "exterior-signage" },
  { name: "Interior Decor Signs", slug: "interior-decor-design" },
  { name: "Custom Banners, Signs, and Graphics", slug: "custom-banners-signs-graphics" },
  { name: "Exhibits and Displays", slug: "exhibits-and-displays" },
  { name: "Point of Purchase Signs", slug: "point-of-purchase-signs" },
  { name: "Sign Hardware and Accessories", slug: "sign-hardware-and-accessories" },
  { name: "Message Boards, Digital Signs and Displays", slug: "message-boards-digital-signs-and-displays" },
  { name: "Promotional Items and Products", slug: "promotional-items-and-products" },
  { name: "Printing and Mailing", slug: "printing-and-mailing" },
  { name: "Germ Prevention Signage", slug: "germ-prevention-signage" },
  { name: "Medical Signage", slug: "medical-signage" },
];

export default function ProductsPage() {
  const [expanded, setExpanded] = useState(false);

  return (
    <>
      <PageHero
        badge="Products"
        title="Your Statement, Our Products"
        subtitle="Custom Business Signage, Graphics & So Much More"
        description="Your business needs to be seen. SIGNTRAFFIC has a wide variety of products to help communicate your message to prospective customers and clients."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products" },
        ]}
        variant="gradient"
      />

      <PageShell>
        <p className="text-mute text-sm italic -mt-4">
          Products and services may vary by location. Please reach out to your local SIGNTRAFFIC center for more information.
        </p>

        <section className="flex flex-col gap-4 max-w-4xl">
          <p className="text-mute text-base md:text-lg leading-relaxed">
            Our expert team can assist you with everything from custom signs and graphics to digital displays, interior décor, and everything in between. Each business is unique and will require a different approach.
          </p>

          {!expanded ? (
            <button
              onClick={() => setExpanded(true)}
              className="self-start flex items-center gap-2 btn-primary text-white font-bold text-sm px-8 py-3 rounded-full transition shadow-md"
            >
              Read More ↓
            </button>
          ) : (
            <div className="flex flex-col gap-8">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-ink mb-3">Your Trusted Sign Company</h2>
                <p className="text-mute leading-relaxed">
                  At SIGNTRAFFIC, we specialize in creating high-quality custom signs designed to meet the specific needs of your business—from design and manufacturing to installation.
                </p>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-ink mb-3">Signs Made for Your Industry</h2>
                <p className="text-mute leading-relaxed mb-4">
                  Every business is unique, and your signage should reflect your goals and brand identity. We offer custom sign options for retail, healthcare, education, hospitality, and more.
                </p>
                <Link href="/industries" className="btn-primary text-white font-semibold px-6 py-3 rounded-full transition text-sm">
                  Explore Industries
                </Link>
                <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2 list-decimal list-inside text-ink text-sm">
                  {industries.map((industry) => (
                    <li key={industry.slug}>
                      <Link href={`/industries/${industry.slug}`} className="hover:text-ink transition">
                        {industry.name}
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
              <button
                onClick={() => setExpanded(false)}
                className="self-start flex items-center gap-2 bg-gray-800 hover:bg-ink text-white font-bold text-sm px-8 py-3 rounded-full transition"
              >
                Read Less ↑
              </button>
            </div>
          )}
        </section>

        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-ink mb-6">Browse Our Product Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {productCategories.map((product) => {
              const image = getImageForItem(product.slug) ?? "/cro1.jpg";
              return (
                <Link
                  key={product.slug}
                  href={`/${product.slug}`}
                  className="group rounded-2xl overflow-hidden border border-hairline shadow-sm hover:shadow-lg transition"
                >
                  <div className="relative w-full h-48 sm:h-52">
                    <Image src={image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-300" sizes="(max-width: 768px) 100vw, 33vw" />
                  </div>
                  <div className="bg-canvas px-5 py-4 flex items-center justify-between gap-3">
                    <span className="text-ink font-semibold text-sm leading-snug">{product.name}</span>
                    <span className="shrink-0 w-9 h-9 rounded-full bg-ink group-hover:opacity-80 flex items-center justify-center text-white font-bold transition">→</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <ProductsTimeline />

        <CTABanner
          title="Need help choosing the right product?"
          description="Our experts will recommend the best signage solutions for your business."
          buttonLabel="Get a Free Consultation"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
