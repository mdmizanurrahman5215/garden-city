import { useState } from "react";
import { motion } from "framer-motion";

import ServiceSelectorItem from "./ServiceSelectorItem";
import ServicePreviewCard from "./ServicePreviewCard";
import { servicesContent } from "../../data/services";

function OurServices() {
  const items = Array.isArray(servicesContent?.items)
    ? servicesContent.items
    : [];
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = items[activeIndex] ?? items[0];

  return (
    <section
      aria-labelledby="our-services-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-2xl text-center lg:mb-14"
        >
          <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            <span className="h-px w-6 bg-accent" />
            {servicesContent?.eyebrow ?? "Our Services"}
            <span className="h-px w-6 bg-accent" />
          </span>

          <h2
            id="our-services-heading"
            className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            {servicesContent?.title ?? "Exceptional Services Tailored to Your Lifestyle"}
          </h2>

          {servicesContent?.description ? (
            <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
              {servicesContent.description}
            </p>
          ) : null}
        </motion.div>

        {/* Interactive Split Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-3.5 lg:col-span-5">
            {items.map((service, index) => (
              <ServiceSelectorItem
                key={service?.id ?? index}
                service={service}
                index={index}
                isActive={index === activeIndex}
                onSelect={setActiveIndex}
              />
            ))}
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-7">
            <ServicePreviewCard service={activeService} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default OurServices;