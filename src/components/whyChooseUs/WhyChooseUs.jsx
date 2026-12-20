import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import WhyChooseCard from "./WhyChooseCard";
import PromiseBanner from "./PromiseBanner";
import { whyChooseUsContent } from "../../data/whyChooseUs";

function WhyChooseUs() {
  const features = Array.isArray(whyChooseUsContent?.features)
    ? whyChooseUsContent.features
    : [];

  return (
    <section
      aria-labelledby="why-choose-us-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Sticky Editorial Header */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-28 lg:col-span-5"
          >
            <span className="mb-4 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              {whyChooseUsContent?.eyebrow ?? "Why Choose Us"}
            </span>

            <h2
              id="why-choose-us-heading"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {whyChooseUsContent?.title ?? "Why Discerning Buyers Choose"}{" "}
              {whyChooseUsContent?.titleAccent ? (
                <span className="block text-accent">
                  {whyChooseUsContent.titleAccent}
                </span>
              ) : null}
            </h2>

            {whyChooseUsContent?.description ? (
              <p className="mt-5 max-w-md text-sm leading-7 text-muted sm:text-base">
                {whyChooseUsContent.description}
              </p>
            ) : null}

            <Link
              to={whyChooseUsContent?.buttonLink ?? "/about"}
              className="group mt-8 inline-flex items-center gap-2.5 border-b border-accent pb-1.5 text-sm font-semibold text-foreground transition-colors duration-300 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>
                {whyChooseUsContent?.buttonLabel ?? "Explore Our Quality Standards"}
              </span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </motion.div>

          {/* Right Column: 2x2 Cards + Promise Banner */}
          <div className="flex flex-col gap-5 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
              {features.map((item, index) => (
                <WhyChooseCard
                  key={item?.id ?? index}
                  item={item}
                  index={index}
                />
              ))}
            </div>

            <PromiseBanner banner={whyChooseUsContent?.promiseBanner} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;