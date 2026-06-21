import Image from "next/image";
import Link from "next/link";
import PageHero from "@/app/components/PageHero";
import PageShell from "@/app/components/PageShell";
import CTABanner from "@/app/components/CTABanner";
import { galleryCategories } from "@/data/gallery-data";

const CAREER_IMAGE = galleryCategories.find((c) => c.slug === "store-interior-and-signs")?.images[1]
  ?? galleryCategories[0].images[0];

const POSITIONS = [
  { title: "Sales Associate", location: "Various Locations", type: "Full-time" },
  { title: "Graphic Designer", location: "Various Locations", type: "Full-time" },
  { title: "Production Specialist", location: "Various Locations", type: "Full-time" },
  { title: "Installation Technician", location: "Various Locations", type: "Full-time" },
];

export default function CareerStatement() {
  return (
    <>
      <PageHero
        badge="Careers"
        title="SIGNTRAFFIC™ Career Opportunities"
        subtitle="Open your mind to a career in high-impact signs and visual communication solutions."
        description="Whether you are completely switching paths or looking to accelerate your current industry momentum, SIGNTRAFFIC is proactively seeking driven, creative professionals."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Careers" },
        ]}
        variant="gradient"
      />

      <PageShell className="bg-slate-50/50">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center -mt-4">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Browse our local openings below to see how your skillset fits our candidate profiles. Positions include sales associates, graphic designers, production, installation, and more.
            </p>
            <Link
              href="#open-positions"
              className="self-start inline-flex items-center bg-ink text-white text-xs sm:text-sm font-bold uppercase tracking-widest px-8 py-4 rounded-xl shadow-lg hover:opacity-80 transition"
            >
              See Open Positions →
            </Link>
          </div>
          <div className="lg:col-span-7">
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden shadow-xl bg-slate-950">
              <video className="w-full h-full object-cover" controls preload="metadata" muted loop playsInline autoPlay>
                <source src="https://assets.mixkit.co/videos/preview/mixkit-industrial-robotic-arm-futuristic-welding-technology-42240-large.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden shadow-md">
            <Image src={CAREER_IMAGE} alt="SIGNTRAFFIC production team" fill className="object-cover" sizes="50vw" />
          </div>
          <div className="lg:col-span-6 flex flex-col gap-5">
            <h2 className="text-blue-900 text-xl sm:text-2xl font-bold leading-snug">
              Plan for Your Future. Discover Your Next Career. Make Your Statement.
            </h2>
            <p className="text-ink text-sm sm:text-base leading-relaxed">
              Our custom sign and graphics company has over 750 locations throughout the world and we continue to grow. Working at SIGNTRAFFIC is so much more than a job.
            </p>
            <p className="text-mute text-sm leading-relaxed">
              SIGNTRAFFIC centers are independently owned and operated. Posted positions are offered by individual Franchisees who interview, hire, manage and pay employees for positions in a specific local location.
            </p>
            <div className="border-2 border-blue-900 rounded-xl px-5 py-4 text-sm font-semibold text-center sm:text-left">
              <span className="text-ink">Interested in a Career with SIGNTRAFFIC Corporate? </span>
              <Link href="/corporate-careers" className="text-ink underline hover:text-red-700">Learn More</Link>
            </div>
            <Link href="/contact-us" className="self-start bg-ink text-white font-semibold text-sm px-7 py-3.5 rounded-full shadow-md hover:opacity-80 transition">
              Explore SIGNTRAFFIC Career Roles
            </Link>
          </div>
        </div>

        <section id="open-positions">
          <h2 className="text-2xl font-bold text-ink mb-6">Open Positions</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {POSITIONS.map((job) => (
              <div key={job.title} className="rounded-xl border border-hairline bg-canvas p-5 shadow-sm hover:shadow-md transition">
                <h3 className="font-bold text-ink">{job.title}</h3>
                <p className="text-mute text-sm mt-1">{job.location} · {job.type}</p>
                <Link href="/contact-us" className="inline-block mt-3 text-sm font-semibold text-ink hover:text-red-700">
                  Apply Now →
                </Link>
              </div>
            ))}
          </div>
          <p className="text-slate-500 text-sm mt-6">
            More listings coming soon.{" "}
            <Link href="/contact-us" className="text-ink underline hover:text-red-700">Contact us</Link> for more information.
          </p>
        </section>

        <CTABanner
          title="Ready to join our team?"
          description="Take the next step in your career with SIGNTRAFFIC."
          buttonLabel="Get In Touch"
          buttonHref="/contact-us"
        />
      </PageShell>
    </>
  );
}
