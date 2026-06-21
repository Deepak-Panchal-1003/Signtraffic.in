"use client";

import { motion, useScroll, useTransform, useInView } from "motion/react";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

const RAIL_WIDTH = 24; // px — dot + line share this column

function TimelineDot({ active }: { active: boolean }) {
  return (
    <motion.span
      animate={{
        scale: active ? 1.25 : 1,
        backgroundColor: active ? "#111111" : "#ffffff",
        borderColor: active ? "#111111" : "#cacacb",
      }}
      transition={{ duration: 0.3 }}
      className="relative z-10 block w-4 h-4 rounded-full border-2 shrink-0"
    />
  );
}

function TimelineCard({
  item,
  index,
}: {
  item: TimelineEntry;
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { margin: "-35% 0px -35% 0px" });

  return (
    <div className="flex gap-3 sm:gap-6 items-center">
      {/* Rail dot — vertically centered to card */}
      <div
        className="shrink-0 flex items-center justify-center self-stretch"
        style={{ width: RAIL_WIDTH }}
      >
        <TimelineDot active={isInView} />
      </div>

      <motion.article
        ref={ref}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.45, delay: index * 0.05 }}
        className="flex-1 min-w-0 grid grid-cols-1 sm:grid-cols-[100px_1fr] lg:grid-cols-[160px_1fr] gap-3 sm:gap-6 lg:gap-8 bg-canvas border border-hairline p-4 sm:p-6 lg:p-8"
      >
        <div className="flex md:flex-col items-center md:items-start gap-3 md:gap-2">
          <span
            className="text-3xl sm:text-4xl lg:text-5xl font-medium text-ink leading-none"
            style={{ fontFamily: "var(--font-display), var(--font-sans), sans-serif" }}
          >
            {item.title}
          </span>
        </div>
        <div className="min-w-0">{item.content}</div>
      </motion.article>
    </div>
  );
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const containerRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [trackHeight, setTrackHeight] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (contentRef.current) {
        setTrackHeight(contentRef.current.offsetHeight);
      }
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (contentRef.current) observer.observe(contentRef.current);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.75", "end 0.4"],
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], [0, trackHeight]);
  const lineOpacity = useTransform(scrollYProgress, [0, 0.05], [0, 1]);

  const railCenter = RAIL_WIDTH / 2;

  return (
    <section
      ref={containerRef}
      className="w-full bg-soft-cloud py-10 sm:py-14 lg:py-16 hairline-top"
    >
      <div className="page-container flex flex-col gap-6 sm:gap-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <h2 className="heading-xl mb-3">Our Journey</h2>
          <p className="body-md text-mute">
            Four decades of helping businesses make their statement — from a single location to a global signage network.
          </p>
        </motion.div>

        <div ref={contentRef} className="relative">
          {/* Track line — centered in rail column */}
          <div
            className="absolute top-0 w-px bg-hairline"
            style={{ left: railCenter, height: trackHeight || "100%" }}
          />
          <motion.div
            className="absolute top-0 w-px bg-ink origin-top"
            style={{
              left: railCenter,
              height: lineHeight,
              opacity: lineOpacity,
            }}
          />

          <div className="flex flex-col gap-4 sm:gap-6">
            {data.map((item, index) => (
              <TimelineCard key={`timeline-${item.title}-${index}`} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
