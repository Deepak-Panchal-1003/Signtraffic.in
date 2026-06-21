"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Productscarousel() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const services = [
    "Graphic Design",
    "Content Development",
    "Project Management",
    "Surveying & Permitting",
    "Installation",
    "Shipping & Storage",
    "Signs & Graphics",
    "Exhibits & Displays",
    "Interior Decor",
    "Promotional Products",
    "Printing & Mailing",
    "Point of Purchase",
    "Interactive & Digital",
    "Consulting",
    "Sales Development",
    "Brand Integrity",
    "Corporate Identity",
    "Compliance",
  ];

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const amount = 350;

      scrollRef.current.scrollBy({
        left: direction === "left" ? -amount : amount,
        behavior: "smooth",
      });
    }
  };

  return (
    <section className="bg-canvas p-10 py-20">
      <div className=" px-6 items-center">
        {/* Heading */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12">
          <div>
            <p className="text-ink font-semibold uppercase tracking-wider mb-3">
              What We Offer
            </p>

            <h2 className="text-2xl md:text-3xl text-ink leading-tight">
              Our Innovative
              <br />
              Products & Services
            </h2>
          </div>

          {/* Navigation */}
          <div className="flex gap-4 mt-8 lg:mt-0">
            <button
              onClick={() => scroll("left")}
              className="w-14 h-14 rounded-full border border-hairline flex items-center justify-center hover:bg-ink hover:text-white transition"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              onClick={() => scroll("right")}
              className="w-14 h-14 rounded-full border border-hairline flex items-center justify-center hover:bg-ink hover:text-white transition"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="min-w-[320px] bg-soft-cloud rounded-3xl p-8 border border-hairline hover:border-red-500 hover:shadow-xl transition-all duration-300"
            >
              <div className="text-ink text-5xl font-bold mb-6">
                {String(index + 1).padStart(2, "0")}
              </div>

              <h3 className="text-2xl  text-ink mb-4">
                {service}
              </h3>

              <p className="text-mute leading-relaxed">
                Delivering professional solutions that enhance your brand,
                improve visibility, and create memorable customer experiences.
              </p>

              <button className="mt-8 inline-flex items-center text-ink font-semibold hover:gap-3 transition-all">
                Learn More →
              </button>
            </div>
          ))}
        </div>

        {/* Bottom Button */}
        <div className="text-center mt-16">
          <button className="btn-primary text-white px-10 py-4 rounded-full font-semibold text-lg transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}