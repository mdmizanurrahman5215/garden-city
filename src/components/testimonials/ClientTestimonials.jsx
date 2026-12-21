import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import TestimonialCard from "./TestimonialCard";
import { testimonialsContent } from "../../data/testimonials";

function ClientTestimonials() {
  const items = Array.isArray(testimonialsContent?.items)
    ? testimonialsContent.items
    : [];
  const metrics = Array.isArray(testimonialsContent?.metrics)
    ? testimonialsContent.metrics
    : [];

  const [startIndex, setStartIndex] = useState(0);

  const handlePrev = () => {
    if (items.length === 0) return;
    setStartIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (items.length === 0) return;
    setStartIndex((prev) => (prev + 1) % items.length);
  };

  const visibleItems =
    items.length <= 3
      ? items
      : [0, 1, 2].map((offset) => items[(startIndex + offset) % items.length]);

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Metrics Row */}
        <div className="mb-12 flex flex-col justify-between gap-8 lg:mb-14 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              {testimonialsContent?.eyebrow ?? "Resident & Investor Voices"}
            </span>

            <h2
              id="testimonials-heading"
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {testimonialsContent?.title ?? "Client Satisfaction &"}{" "}
              <span className="text-accent">
                {testimonialsContent?.titleAccent ?? "Testimonials"}
              </span>
            </h2>

            {testimonialsContent?.description ? (
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                {testimonialsContent.description}
              </p>
            ) : null}
          </motion.div>

          {/* Summary Metrics + Controls */}
          <div className="flex flex-wrap items-center gap-4">
            {metrics.length > 0 ? (
              <div className="grid grid-cols-3 divide-x divide-border rounded-2xl border border-border bg-surface">
                {metrics.map((metric, idx) => (
                  <div key={metric?.label ?? idx} className="px-4 py-3 text-center">
                    <span className="block font-display text-lg font-semibold text-accent sm:text-xl">
                      {metric.value}
                    </span>
                    <span className="mt-0.5 block text-[11px] text-muted">
                      {metric.label}
                    </span>
                  </div>
                ))}
              </div>
            ) : null}

            {items.length > 3 ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous testimonials"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next testimonials"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-accent hover:text-accent"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            ) : null}
          </div>
        </div>

        {/* Testimonials Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={startIndex}
            initial={{ opacity: 0.55 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.55 }}
            transition={{ duration: 0.3 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6"
          >
            {visibleItems.map((item, idx) => (
              <TestimonialCard
                key={item?.id ?? idx}
                item={item}
                index={idx}
                featured={idx === 1}
              />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

export default ClientTestimonials;