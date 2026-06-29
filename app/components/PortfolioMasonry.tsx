"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatedItem } from "./AnimatedSection";

type ImageDimensions = {
  width: number;
  height: number;
};

function useImageDimensions(src: string): ImageDimensions | null {
  const [dims, setDims] = useState<ImageDimensions | null>(null);

  useEffect(() => {
    setDims(null);
    const img = new window.Image();
    img.onload = () => {
      setDims({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.src = src;
  }, [src]);

  return dims;
}

export function PortfolioImage({
  src,
  alt,
  featured = false,
  categoryName,
  projectCount,
}: {
  src: string;
  alt: string;
  featured?: boolean;
  categoryName?: string;
  projectCount?: number;
}) {
  const [mounted, setMounted] = useState(false);
  const dims = useImageDimensions(src);

  useEffect(() => {
    setMounted(true);
  }, []);

  const aspectRatio =
    mounted && dims ? `${dims.width} / ${dims.height}` : "4 / 3";

  return (
    <div
      className="relative w-full overflow-hidden bg-soft-cloud group"
      style={{ aspectRatio }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="image-contain"
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
      />
      {!mounted && (
        <div className="absolute inset-0 animate-pulse bg-hairline-soft pointer-events-none" />
      )}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-300 pointer-events-none" />
      {featured && categoryName && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/70 to-transparent pointer-events-none">
          <h3 className="text-white font-medium text-sm sm:text-base">{categoryName}</h3>
          {projectCount !== undefined && (
            <p className="text-white/80 text-xs">{projectCount} projects</p>
          )}
        </div>
      )}
    </div>
  );
}

type PortfolioMasonryProps = {
  images: string[];
  title?: string;
  showFeatured?: boolean;
  categoryName?: string;
  projectCount?: number;
  maxImages?: number;
  className?: string;
};

export default function PortfolioMasonry({
  images,
  title = "project",
  showFeatured = false,
  categoryName,
  projectCount,
  maxImages,
  className = "",
}: PortfolioMasonryProps) {
  const visibleImages = maxImages ? images.slice(0, maxImages) : images;

  return (
   <div className={`columns-2 sm:columns-3 lg:columns-4 [column-gap:16px] sm:[column-gap:20px] lg:[column-gap:24px] ${className}`}>
      {visibleImages.map((src, i) => (
        <AnimatedItem key={`${src}-${i}`} delay={i * 0.04} className="break-inside-avoid mb-4 sm:mb-5 lg:mb-6 overflow-hidden rounded-lg">
          <PortfolioImage
            src={src}
            alt={`${title} ${i + 1}`}
            featured={showFeatured && i === 0}
            categoryName={categoryName}
            projectCount={projectCount}
          />
        </AnimatedItem>
      ))}
    </div>
  );
}
