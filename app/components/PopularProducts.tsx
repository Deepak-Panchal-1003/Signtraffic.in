"use client";

import Image from "next/image";
import Link from "next/link";
import { getHomePopularProductImage } from "@/data/gallery-data";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";

const products = [
  { name: "Custom Banners, Signs, & Graphics", href: "/custom-banners-signs-graphics", slug: "custom-banners-signs-graphics" },
  { name: "Message Boards, Digital Signs & Displays", href: "/message-boards-digital-signs-and-displays", slug: "message-boards-digital-signs-and-displays" },
  { name: "Printing & Mailing", href: "/printing-and-mailing", slug: "printing-and-mailing" },
  { name: "Exterior Signage", href: "/exterior-signage", slug: "exterior-signage" },
];

function ArrowIcon({ className = "" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`w-4 h-4 ${className}`}
      aria-hidden
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function PopularProducts() {
  return (
    <AnimatedSection className="w-full bg-canvas py-8 sm:py-12 lg:py-14">
      <div className="page-container">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6 sm:mb-8">
          <h2 className="heading-xl">
            Explore Popular Custom Signs and Visual Solutions
          </h2>
          <Link
            href="/products"
            className="shrink-0 self-start sm:self-auto btn-primary text-sm whitespace-nowrap inline-flex items-center gap-2"
          >
            Browse All Products
            <ArrowIcon className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {products.map((product, i) => (
            <AnimatedItem key={product.name} delay={i * 0.1}>
              <Link href={product.href} className="group block product-card h-full">
                <div className="product-card-image overflow-hidden">
                  <Image
                    src={getHomePopularProductImage(product.slug) ?? "/cro1.jpg"}
                    alt={product.name}
                    fill
                    className="image-contain transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 25vw"
                  />
                </div>
                <div className="pt-3 pb-1 flex items-center justify-between gap-3 min-h-[3.5rem]">
                  <span className="body-strong text-sm leading-snug group-hover:underline group-hover:underline-offset-2 transition-colors">
                    {product.name}
                  </span>
                  <span className="shrink-0 w-10 h-10 rounded-full bg-ink text-white border border-ink flex items-center justify-center transition-colors duration-300 group-hover:bg-canvas group-hover:text-ink group-hover:border-hairline">
                    <ArrowIcon />
                  </span>
                </div>
              </Link>
            </AnimatedItem>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
