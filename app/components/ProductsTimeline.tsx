"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const materials = [
  { name: "Acrylic Signs",              slug: "acrylic-signs" },
  { name: "Aluminum and Metal Signs",   slug: "aluminum-and-metal-signs" },
  { name: "Carved Wood Signs",          slug: "carved-wood-signs" },
  { name: "Coroplast Signs",            slug: "coroplast-signs" },
  { name: "Corrugated Plastic Signs",   slug: "corrugated-plastic-signs" },
  { name: "Corrugated Signs",           slug: "corrugated-signs" },
  { name: "Fabric Signs",               slug: "fabric-signs" },
  { name: "Magnetic Signs",             slug: "magnetic-signs" },
  { name: "Neon Signs",                 slug: "neon-signs" },
  { name: "Plastic Signs",              slug: "plastic-signs" },
  { name: "PVC Signs",                  slug: "pvc-signs" },
  { name: "Sign Care and Installation", slug: "sign-care-and-installation" },
  { name: "Vinyl Banners & Signs",      slug: "vinyl-banners-signs" },
  { name: "Wood Signs",                 slug: "wood-signs" },
];

export default function ProductsTimeline() {
  const [materialsExpanded, setMaterialsExpanded] = useState(false);

  return (
    <section className="w-full max-w-screen-xl mx-auto px-6 py-16">
      <div className="flex gap-12 items-start">

        {/* LEFT — Sticky image, only sticky within this section */}
        <div className="hidden md:block shrink-0 sticky top-24 self-start">
          <div className="w-[500px] h-[500px] rounded-2xl overflow-hidden shadow-xl">
            <Image
              src="/cro1.jpg"
              alt="Products visual"
              width={500}
              height={500}
              className="object-cover w-full h-full"
            />
          </div>
        </div>

        {/* RIGHT — Timeline content */}
        <div className="flex-1 flex flex-col">

          {/* Timeline line */}
          <div className="relative flex flex-col gap-0">

            {/* Entry 1 — Browse by Event */}
            <div className="relative flex gap-6 pb-12">
              {/* Dot + line */}
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-ink shrink-0 mt-1" />
                <div className="flex-1 w-0.5 bg-gray-200 mt-1" />
              </div>
              {/* Content */}
              <div className="flex flex-col gap-4 pb-2">
                <h2 className="text-2xl md:text-3xl  text-ink">
                  Browse by Event
                </h2>
                <p className="text-mute text-base leading-relaxed">
                  Use custom signage and graphics to build awareness, provide information, and express
                  your distinctive personality for any event. Let SIGNTRAFFIC help you with all your
                  event sign needs — on time and within your budget.
                </p>
                <Link
                  href="/explore"
                  className="self-start btn-primary text-white font-semibold px-6 py-3 rounded-full transition"
                >
                  Explore Events
                </Link>
              </div>
            </div>

            {/* Entry 2 — Browse by Signage Material */}
            <div className="relative flex gap-6 pb-4">
              {/* Dot */}
              <div className="flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-ink shrink-0 mt-1" />
              </div>
              {/* Content */}
              <div className="flex flex-col gap-4 pb-2">
                <h2 className="text-2xl md:text-3xl  text-ink">
                  Browse by Signage Material
                </h2>
                <p className="text-mute text-base leading-relaxed">
                  Discover detailed information on various common sign materials, including acrylic
                  signs, PVC signs, plastic signs, aluminum signs, and banner material (including
                  vinyl banners). You&apos;ll also find specifics on caring for your signs, installing
                  them, using them creatively, and more.
                </p>
                <Link
                  href="/explore"
                  className="self-start btn-primary text-white font-semibold px-6 py-3 rounded-full transition"
                >
                  Explore Materials
                </Link>

                {/* Read More / Less for materials */}
                {!materialsExpanded ? (
                  <button
                    onClick={() => setMaterialsExpanded(true)}
                    className="self-start flex items-center gap-2 btn-primary text-white font-bold text-base px-8 py-3 rounded-full transition shadow-md"
                  >
                    Read More <span className="text-lg">↓</span>
                  </button>
                ) : (
                  <div className="flex flex-col gap-4">
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 list-disc list-inside text-ink text-sm">
                      {materials.map((m) => (
                        <li key={m.slug}>
                          <Link
                            href={`/materials/${m.slug}`}
                            className="hover:text-ink transition"
                          >
                            {m.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={() => setMaterialsExpanded(false)}
                      className="self-start flex items-center gap-2 bg-gray-800 hover:bg-ink text-white font-bold text-base px-8 py-3 rounded-full transition shadow-md"
                    >
                      Read Less <span className="text-lg">↑</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
