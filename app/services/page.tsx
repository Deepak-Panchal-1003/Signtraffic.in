import Link from "next/link";
import Image from "next/image";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import FAQSection from "@/app/components/FAQSection";
import CTABanner from "@/app/components/CTABanner";
import Servicessection from "../components/Servicessection";
import { getImageForItem } from "@/data/gallery-data";

const serviceCategories = [
  {
    title: "Design Services",
    slug: "design-services",
    description: "Creative design expertise to bring your brand vision to life.",
    items: ["Graphic Design", "Brand Identity", "Signage Consultation", "Digital Content Creation"],
  },
  {
    title: "Installation Services",
    slug: "installation-services",
    description: "Professional installation done right, the first time.",
    items: ["Professional Installation", "Site Surveys", "Permit Assistance", "Maintenance & Repair"],
  },
  {
    title: "Production Services",
    slug: "production-services",
    description: "In-house production for fast turnaround and quality output.",
    items: ["Wide Format Printing", "Vehicle Wraps", "Digital Printing", "Screen Printing"],
  },
];

const SERVICE_FAQ = [
  {
    question: "What types of businesses can benefit from signage services?",
    answer: "Any business that wants to enhance visibility and make a strong impression on potential customers can benefit, including retail stores, restaurants, corporations, and small businesses.",
  },
  {
    question: "How are the designs for the signs created?",
    answer: "The designs are created in collaboration with clients. Our design team discusses your brand, goals, and vision to create a tailored design.",
  },
  {
    question: "What materials do you use for commercial signs?",
    answer: "We use materials like acrylic, coroplast, PVC sheets, aluminum, and more depending on aesthetics, durability, and cost requirements.",
  },
];

const serviceDetails = [
  { title: "Content Development", desc: "Our experts will work closely with you to create a targeted content strategy for your signs and graphics." },
  { title: "Graphic Design", desc: "Bring your visual communication to life with the help of our graphic design experts using state-of-the-art technology." },
  { title: "Project Management", desc: "Allow our experts to manage every part of your signage project from start to finish." },
  { title: "Survey & Permitting", desc: "Our sign specialists can survey your site, obtain permits, and ensure compliance with all local codes." },
  { title: "Shipping & Storage", desc: "We offer complete transportation and storage services for your signage." },
  { title: "Sign Installation", desc: "Our team ensures safe and proper installation of all signage components." },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        badge="Services"
        title="SIGNTRAFFIC Services – Driving Visibility, Delivering Results"
        subtitle="We Are Ready to Bring Your Vision to Life"
        description="SIGNTRAFFIC® offers more than just signs – we offer a breadth of services at scale. Our team of designers, project managers, and innovators handle projects of all sizes and scopes."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
        variant="gradient"
      />

      <PageShell>
        <section>
          <h2 className="text-xl sm:text-2xl font-bold text-ink mb-6">Browse Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {serviceCategories.map((cat) => {
              const image = getImageForItem(cat.slug);
              return (
                <div key={cat.slug} className="rounded-2xl border border-hairline bg-canvas shadow-sm hover:shadow-lg transition flex flex-col overflow-hidden">
                  {image && (
                    <div className="relative h-40 w-full">
                      <Image src={image} alt={cat.title} fill className="object-cover" sizes="33vw" />
                    </div>
                  )}
                  <div className="p-6 flex flex-col gap-4 flex-1">
                    <h3 className="text-lg font-bold text-ink">{cat.title}</h3>
                    <p className="text-mute text-sm leading-relaxed">{cat.description}</p>
                    <ul className="flex flex-col gap-2 mt-auto">
                      {cat.items.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-sm text-ink">
                          <span className="w-1.5 h-1.5 rounded-full bg-ink shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link href={`/${cat.slug}`} className="flex items-center justify-between px-6 py-4 bg-soft-cloud border-t border-hairline hover:bg-red-50 transition group">
                    <span className="text-sm font-semibold text-ink group-hover:text-ink transition">Explore {cat.title}</span>
                    <span className="w-8 h-8 rounded-full bg-ink flex items-center justify-center text-white text-sm font-bold group-hover:opacity-80 transition">→</span>
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        <Servicessection />

        <section className="rounded-2xl bg-blue-50 border border-blue-100 p-6 sm:p-8 flex flex-col gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-ink mb-3">
              The Leader in <span className="text-ink">Custom Signage Solutions</span>
            </h2>
            <p className="text-mute leading-relaxed">
              SIGNTRAFFIC is a global leader in providing custom signs for businesses that need to make a lasting impression—from initial creative design to installation and maintenance.
            </p>
          </div>
          <div className="border-2 border-blue-900 rounded-xl p-5 sm:p-6 flex flex-col gap-4 bg-canvas">
            <h3 className="text-lg font-bold text-ink">Our services include*</h3>
            <div className="flex flex-col gap-3 text-ink text-sm sm:text-base">
              {serviceDetails.map(({ title, desc }) => (
                <p key={title}>
                  <span className="font-semibold text-ink">{title} – </span>
                  {desc}
                </p>
              ))}
            </div>
            <p className="text-sm text-sale italic">
              *Products and services may vary by location. Please contact your local SIGNTRAFFIC center for more information.
            </p>
          </div>
        </section>

        <FAQSection
          title="Business Signage FAQ"
          subtitle="Common questions about our signage services"
          items={SERVICE_FAQ}
        />

        <CTABanner
          title="Ready to get started?"
          description="Find your local SIGNTRAFFIC center and bring your vision to life."
          buttonLabel="Contact Your Local SIGNTRAFFIC"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
