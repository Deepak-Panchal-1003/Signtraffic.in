"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

const DEFAULT_IMAGES = ["/cro1.jpg", "/cro2.jpg", "/cro3.jpg", "/cro4.jpg"];

type SlugCarouselProps = {
  title: string;
  subtitle?: string;
  images?: string[];
};

export default function SlugCarousel({
  title,
  subtitle,
  images = DEFAULT_IMAGES,
}: SlugCarouselProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    Autoplay({ delay: 4000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  return (
    <div className="relative w-full overflow-hidden">
      <div className="w-full overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {images.map((src, index) => (
            <div key={`${src}-${index}`} className="relative flex-[0_0_100%] w-full h-[220px] sm:h-[300px] md:h-[380px] lg:h-[420px] shrink-0">
              <Image
                src={src}
                alt={`${title} — slide ${index + 1}`}
                fill
                priority={index === 0}
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1280px"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10 pointer-events-none" />

      <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-8 md:p-10 pointer-events-none">
        {subtitle && (
          <span className="text-white/80 font-medium text-xs sm:text-sm uppercase tracking-widest mb-2">
            {subtitle}
          </span>
        )}
        <h2 className="display-campaign text-white max-w-2xl">
          {title}
        </h2>
      </div>

      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            aria-label={`Go to slide ${index + 1}`}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === selectedIndex
                ? "w-6 bg-white"
                : "w-2 bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
