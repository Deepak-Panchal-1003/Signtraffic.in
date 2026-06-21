"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import AnimatedSection, { AnimatedItem } from "./AnimatedSection";

export type FAQItem = { question: string; answer: string };

export default function FAQSection({
  title = "Frequently Asked Questions",
  subtitle,
  items,
}: {
  title?: string;
  subtitle?: string;
  items: FAQItem[];
}) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <AnimatedSection className="flex flex-col gap-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-2xl mx-auto"
      >
        <h2 className="heading-xl">{title}</h2>
        {subtitle && <p className="body-md text-mute mt-2">{subtitle}</p>}
      </motion.div>

      <div className="flex flex-col max-w-3xl mx-auto w-full">
        {items.map((item, i) => {
          const isOpen = open === i;
          return (
            <AnimatedItem key={item.question} delay={i * 0.06}>
              <div className="faq-row">
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <span className="heading-md">{item.question}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.25 }}
                    className="shrink-0 w-8 h-8 rounded-full bg-soft-cloud text-ink flex items-center justify-center font-medium"
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <motion.div
                        initial={{ y: -8 }}
                        animate={{ y: 0 }}
                        exit={{ y: -8 }}
                        className="pt-4 body-md text-mute leading-relaxed"
                      >
                        {item.answer}
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </AnimatedItem>
          );
        })}
      </div>
    </AnimatedSection>
  );
}
