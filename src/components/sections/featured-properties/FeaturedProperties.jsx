import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { featuredProperties, propertyCategories } from "../../../data/featuredProperties";
// import {
//   featuredProperties,
//   propertyCategories,
// } from "../../data/featuredProperties";

const FeaturedProperties = () => {
  const [activeCategory, setActiveCategory] = useState("All Estates");
  const [currentIndex, setCurrentIndex] = useState(0);

  const filteredProperties =
    activeCategory === "All Estates"
      ? featuredProperties
      : featuredProperties?.filter((item) => item?.category === activeCategory);

  const safeProperties =
    filteredProperties?.length > 0 ? filteredProperties : featuredProperties;

  const primaryProperty = safeProperties?.[currentIndex] ?? safeProperties?.[0];
  const secondaryUpper =
    safeProperties?.[(currentIndex + 1) % safeProperties.length] ??
    safeProperties?.[1] ??
    primaryProperty;
  const secondaryLower =
    safeProperties?.[(currentIndex + 2) % safeProperties.length] ??
    safeProperties?.[2] ??
    primaryProperty;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % safeProperties.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + safeProperties.length) % safeProperties.length
    );
  };

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentIndex(0);
  };

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#101418] py-16 text-[#FCFBF8] lg:py-24">
      {/* Subtle Forest Ambient Background */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#183D32]/40 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/4 h-72 w-72 rounded-full bg-[#183D32]/25 blur-3xl" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        {/* Top Row: Brand Mark & Pagination Controls */}
        <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
          <p className="font-serif text-sm tracking-[0.2em] text-[#FCFBF8]/90 uppercase sm:text-base">
            Premium Real Estate <br className="hidden sm:block" />
            <span className="text-[#A8AAA6]">Experience</span>
          </p>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              aria-label="Previous property"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B98255]/40 text-[#B98255] transition hover:border-[#B98255] hover:bg-[#B98255] hover:text-[#101418]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="font-mono text-xs tracking-widest text-[#A8AAA6]">
              0{currentIndex + 1} / 0{safeProperties?.length ?? 1}
            </span>
            <button
              onClick={handleNext}
              aria-label="Next property"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#B98255]/40 text-[#B98255] transition hover:border-[#B98255] hover:bg-[#B98255] hover:text-[#101418]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Main 12-Column Editorial Layout */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Heading & Vertical Category Timeline */}
          <div className="flex flex-col justify-between lg:col-span-3">
            <div>
              <p className="text-[11px] font-medium tracking-[0.25em] text-[#B98255] uppercase">
                03 — Featured Properties
              </p>
              <h2 className="mt-4 font-serif text-4xl leading-tight font-normal tracking-tight text-[#FCFBF8] sm:text-5xl">
                Architectural <br /> Icons
              </h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#A8AAA6]">
                An intentional collection of signature residences across Dhaka.
              </p>

              {/* Vertical Category Selector */}
              <ul className="relative mt-10 space-y-5 border-l border-[#20272A] pl-6">
                {propertyCategories.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <li key={category} className="relative">
                      {isActive && (
                        <motion.span
                          layoutId="activeCategoryDot"
                          className="absolute top-1.5 -left-[29px] h-2.5 w-2.5 rounded-full bg-[#B98255] ring-4 ring-[#B98255]/20"
                        />
                      )}
                      {!isActive && (
                        <span className="absolute top-2 -left-[27px] h-1.5 w-1.5 rounded-full bg-[#B98255]/50" />
                      )}
                      <button
                        onClick={() => handleCategoryChange(category)}
                        className={`text-left text-sm transition-colors ${
                          isActive
                            ? "font-medium text-[#FCFBF8]"
                            : "text-[#A8AAA6] hover:text-[#FCFBF8]"
                        }`}
                      >
                        {category}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-12 lg:mt-20">
              <span className="inline-block rounded-full border border-[#20272A] bg-[#20272A]/60 px-4 py-1.5 text-xs text-[#A8AAA6]">
                14 Properties • Strictly Bespoke
              </span>
            </div>
          </div>

          {/* Center Column: Primary Signature Estate Card with Copper L-Brackets */}
          <div className="relative lg:col-span-5">
            {/* Copper Corner Brackets */}
            <span className="pointer-events-none absolute -top-2.5 -left-2.5 z-20 h-10 w-10 border-t-2 border-l-2 border-[#B98255]" />
            <span className="pointer-events-none absolute -top-2.5 -right-2.5 z-20 h-10 w-10 border-t-2 border-r-2 border-[#B98255]" />
            <span className="pointer-events-none absolute -bottom-2.5 -left-2.5 z-20 h-10 w-10 border-b-2 border-l-2 border-[#B98255]" />
            <span className="pointer-events-none absolute -right-2.5 -bottom-2.5 z-20 h-10 w-10 border-r-2 border-b-2 border-[#B98255]" />

            <AnimatePresence mode="wait">
              <motion.div
                key={primaryProperty?.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
                className="group relative h-[520px] w-full overflow-hidden rounded-xl border border-[#20272A] bg-[#20272A] sm:h-[580px]"
              >
                <img
                  src={primaryProperty?.image ?? ""}
                  alt={primaryProperty?.title ?? "Featured Property"}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101418] via-[#101418]/40 to-transparent" />

                {/* Top Tag */}
                <span className="absolute top-5 right-5 rounded-full border border-[#FCFBF8]/20 bg-[#101418]/75 px-3.5 py-1 text-[10px] font-medium tracking-[0.15em] text-[#B98255] uppercase backdrop-blur-md">
                  {primaryProperty?.tag ?? "SIGNATURE ESTATE"}
                </span>

                {/* Bottom Details */}
                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                  <div className="flex items-end justify-between gap-4 border-b border-[#FCFBF8]/15 pb-4">
                    <div>
                      <h3 className="font-serif text-xl tracking-wide text-[#FCFBF8] uppercase sm:text-2xl">
                        {primaryProperty?.title ?? "Signature Villa"}
                      </h3>
                      <p className="mt-1 text-xs text-[#A8AAA6]">
                        — {primaryProperty?.location ?? "Dhaka"}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full border border-[#B98255]/50 bg-[#101418]/60 px-3 py-1 text-[10px] tracking-wider text-[#FCFBF8] uppercase">
                      {primaryProperty?.status ?? "AVAILABLE"}
                    </span>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xl font-semibold text-[#B98255]">
                        {primaryProperty?.price ?? "Price on Request"}
                      </p>
                      <p className="mt-0.5 text-xs text-[#A8AAA6]">
                        {primaryProperty?.beds ?? 0} Beds •{" "}
                        {primaryProperty?.baths ?? 0} Baths •{" "}
                        {primaryProperty?.area ?? "N/A"}
                      </p>
                    </div>

                    <button className="inline-flex items-center gap-2 rounded-full border border-[#B98255] bg-transparent px-5 py-2.5 text-xs font-medium text-[#FCFBF8] transition hover:bg-[#B98255] hover:text-[#101418]">
                      View Residence
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Column: Two Stacked Compact Architectural Cards */}
          <div className="flex flex-col gap-6 lg:col-span-4">
            {[secondaryUpper, secondaryLower].map((item, idx) => (
              <motion.div
                key={`${item?.id}-${idx}`}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="group relative h-[260px] w-full overflow-hidden rounded-xl border border-[#20272A] bg-[#20272A]"
              >
                <img
                  src={item?.image ?? ""}
                  alt={item?.title ?? "Property"}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101418]/95 via-[#101418]/35 to-transparent" />

                <span className="absolute top-4 right-4 rounded-full border border-[#FCFBF8]/20 bg-[#101418]/75 px-3 py-1 text-[10px] font-medium tracking-wider text-[#FCFBF8] uppercase backdrop-blur-md">
                  {item?.tag ?? item?.status}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h4 className="font-serif text-lg tracking-wide text-[#FCFBF8] uppercase">
                    {item?.title ?? "Residence"}
                  </h4>
                  <p className="mt-0.5 text-xs text-[#A8AAA6]">
                    {item?.location ?? "Dhaka"}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3 border-t border-[#FCFBF8]/15 pt-3 text-xs">
                    <span className="font-semibold text-[#B98255]">
                      {item?.price ?? "On Request"}
                    </span>
                    <span className="text-[#A8AAA6]">
                      | {item?.beds ?? 0} Beds • {item?.baths ?? 0} Baths •{" "}
                      {item?.area ?? "N/A"}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Right CTA Button */}
        <div className="mt-12 flex justify-end">
          <button className="inline-flex items-center gap-2 rounded-full bg-[#B98255] px-7 py-3 text-xs font-semibold tracking-wide text-[#101418] transition hover:bg-[#FCFBF8]">
            View All Properties
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProperties;