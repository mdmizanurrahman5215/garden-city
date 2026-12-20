import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  Building2,
  BriefcaseBusiness,
  House,
  Layers2,
  Map,
} from "lucide-react";

import {
  propertyCategories,
  propertyCategoriesContent,
} from "../../../data/propertyCategories";

const categoryIcons = {
  "building-2": Building2,
  house: House,
  "layers-2": Layers2,
  map: Map,
  "briefcase-business": BriefcaseBusiness,
  building: Building,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

function PropertyCategories() {
  const categories = Array.isArray(propertyCategories) ? propertyCategories : [];
  const [activeIndex, setActiveIndex] = useState(0);

  const activeCategory = categories[activeIndex] ?? categories[0];
  const ActiveIcon = categoryIcons[activeCategory?.icon] ?? Building2;
  const activeSlug = activeCategory?.slug ?? "";

  return (
    <section
      aria-labelledby="property-categories-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 border-b border-border/70 pb-8 lg:mb-16 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              {propertyCategoriesContent?.eyebrow ?? "Categories"}
            </span>

            <h2
              id="property-categories-heading"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {propertyCategoriesContent?.title ?? "Explore by Property Type"}
            </h2>
          </div>

          <div className="flex max-w-md flex-col items-start gap-4 lg:items-end lg:text-right">
            {propertyCategoriesContent?.description ? (
              <p className="text-sm leading-7 text-muted">
                {propertyCategoriesContent.description}
              </p>
            ) : null}

            <Link
              to={propertyCategoriesContent?.buttonLink ?? "/properties"}
              className="group inline-flex items-center gap-2.5 border-b border-accent pb-1.5 text-sm font-semibold text-foreground transition-colors duration-300 hover:text-accent"
            >
              <span>
                {propertyCategoriesContent?.buttonLabel ?? "Explore All Properties"}
              </span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>

        {/* Interactive Split Layout */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Numbered Interactive List */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="flex flex-col lg:col-span-7"
          >
            {categories.map((category, index) => {
              const Icon = categoryIcons[category?.icon] ?? Building2;
              const isActive = index === activeIndex;
              const slug = category?.slug ?? "";
              const formattedIndex = String(index + 1).padStart(2, "0");

              return (
                <motion.div
                  key={category?.id ?? slug ?? index}
                  variants={itemVariants}
                  onMouseEnter={() => setActiveIndex(index)}
                  onFocus={() => setActiveIndex(index)}
                  className="relative"
                >
                  <Link
                    to={slug ? `/properties?category=${encodeURIComponent(slug)}` : "/properties"}
                    className={`group flex flex-col gap-3 py-6 transition-colors duration-300 sm:flex-row sm:items-center sm:justify-between sm:py-7 ${
                      isActive ? "text-foreground" : "text-foreground/70 hover:text-foreground"
                    }`}
                  >
                    <div className="flex items-start gap-4 sm:items-center sm:gap-6">
                      {/* Index Number */}
                      <span
                        className={`font-mono text-xs font-semibold tracking-[0.2em] transition-colors duration-300 ${
                          isActive ? "text-accent" : "text-muted"
                        }`}
                      >
                        {formattedIndex}
                      </span>

                      {/* Icon + Title & Description */}
                      <div>
                        <div className="flex items-center gap-3">
                          <Icon
                            size={19}
                            strokeWidth={1.75}
                            className={`shrink-0 transition-colors duration-300 ${
                              isActive ? "text-accent" : "text-muted group-hover:text-accent"
                            }`}
                          />
                          <h3 className="font-display text-xl font-semibold tracking-tight sm:text-2xl">
                            {category?.name ?? "Property"}
                          </h3>
                        </div>

                        <AnimatePresence initial={false}>
                          {isActive && category?.description ? (
                            <motion.p
                              key="desc"
                              initial={{ opacity: 0, height: 0, marginTop: 0 }}
                              animate={{ opacity: 1, height: "auto", marginTop: 8 }}
                              exit={{ opacity: 0, height: 0, marginTop: 0 }}
                              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                              className="max-w-lg overflow-hidden text-sm leading-6 text-muted"
                            >
                              {category.description}
                            </motion.p>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    </div>

                    {/* Right Count + Arrow */}
                    <div className="flex items-center gap-4 pl-8 sm:pl-0">
                      <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                        {category?.propertyCount ?? "Explore"}
                      </span>

                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isActive
                            ? "border-accent bg-accent text-white"
                            : "border-border text-foreground/70 group-hover:border-accent group-hover:text-accent"
                        }`}
                      >
                        <ArrowUpRight
                          size={18}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </Link>

                  {/* Base Hairline Divider */}
                  <div className="h-px w-full bg-border/70" />

                  {/* Shared-Element Animated Active Underline */}
                  {isActive && (
                    <motion.div
                      layoutId="activeCategoryUnderline"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute bottom-0 left-0 h-[2px] w-full bg-accent"
                    />
                  )}
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right: Sticky Floating Architectural Preview */}
          <div className="lg:sticky lg:top-24 lg:col-span-5">
            {activeCategory ? (
              <Link
                to={activeSlug ? `/properties?category=${encodeURIComponent(activeSlug)}` : "/properties"}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[28px] border border-border bg-surface shadow-xl shadow-black/10 dark:shadow-black/40 sm:aspect-[16/11] lg:aspect-[4/5]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCategory?.id ?? activeSlug ?? activeIndex}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    {activeCategory?.image ? (
                      <img
                        src={activeCategory.image}
                        alt={activeCategory?.name ?? "Selected property category"}
                        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950" />
                    )}

                    {/* Vignette Overlay */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/15"
                    />

                    {/* Top Floating Pill */}
                    <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/60 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                        {String(activeIndex + 1).padStart(2, "0")} //{" "}
                        {activeCategory?.propertyCount ?? "Featured"}
                      </span>

                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/20 bg-slate-950/50 text-white backdrop-blur-md">
                        <ActiveIcon size={18} strokeWidth={1.75} />
                      </span>
                    </div>

                    {/* Bottom Info Bar */}
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                          Discover Collection
                        </p>
                        <h4 className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                          {activeCategory?.name ?? "Property"}
                        </h4>
                      </div>

                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-white transition-transform duration-300 group-hover:scale-105">
                        <ArrowUpRight
                          size={20}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PropertyCategories;