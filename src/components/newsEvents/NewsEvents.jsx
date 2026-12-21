import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import FeaturedNewsCard from "./FeaturedNewsCard";
import NewsEventRowCard from "./NewsEventRowCard";
import { newsEventsContent } from "../../data/newsEvents";

function NewsEvents() {
  const categories = Array.isArray(newsEventsContent?.categories)
    ? newsEventsContent.categories
    : ["All"];
  const allItems = Array.isArray(newsEventsContent?.items)
    ? newsEventsContent.items
    : [];
  const featured = newsEventsContent?.featured;

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return allItems;
    return allItems.filter((item) => item?.category === activeCategory);
  }, [activeCategory, allItems]);

  const showFeatured =
    featured &&
    (activeCategory === "All" || featured?.category === activeCategory);

  return (
    <section
      aria-labelledby="news-events-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header + Filter Pills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              {newsEventsContent?.eyebrow ?? "Journal & Dispatches"}
            </span>

            <h2
              id="news-events-heading"
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {newsEventsContent?.title ?? "News &"}{" "}
              <span className="text-accent">
                {newsEventsContent?.titleAccent ?? "Events"}
              </span>
            </h2>

            {newsEventsContent?.description ? (
              <p className="mt-3 text-sm leading-6 text-muted sm:text-base">
                {newsEventsContent.description}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-border bg-surface p-1">
              {categories.map((category) => {
                const isActive = category === activeCategory;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "bg-accent text-white"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <Link
              to={newsEventsContent?.archiveLink ?? "/news"}
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent sm:text-sm"
            >
              <span>{newsEventsContent?.archiveLabel ?? "All Dispatches"}</span>
              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {showFeatured ? (
            <div className="lg:col-span-6">
              <FeaturedNewsCard article={featured} />
            </div>
          ) : null}

          <div
            className={`flex flex-col gap-4 ${
              showFeatured ? "lg:col-span-6" : "lg:col-span-12"
            }`}
          >
            {filteredItems.map((item, index) => (
              <NewsEventRowCard key={item?.id ?? index} item={item} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NewsEvents;