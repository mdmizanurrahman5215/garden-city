import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

function TestimonialCard({ item, index = 0, featured = false }) {
  if (!item) return null;

  const rating = Math.max(0, Math.min(5, Number(item?.rating ?? 5)));

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: 0.08 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`group flex h-full flex-col justify-between rounded-[24px] border p-6 transition-all duration-300 sm:p-7 ${
        featured
          ? "border-accent/55 bg-surface shadow-xl shadow-accent/10"
          : "border-border bg-surface/80 hover:border-accent/45 hover:bg-surface"
      }`}
    >
      <div>
        {/* Top Row: Stars + Quote Icon */}
        <div className="flex items-center justify-between gap-3">
          <div
            aria-label={`${rating} out of 5 stars`}
            className="flex items-center gap-1 text-accent"
          >
            {Array.from({ length: rating }).map((_, idx) => (
              <Star key={idx} size={14} className="fill-accent text-accent" />
            ))}
          </div>

          <Quote
            size={18}
            className="text-muted/50 transition-colors duration-300 group-hover:text-accent"
          />
        </div>

        {/* Quote Copy */}
        <blockquote className="mt-5 font-serif text-base leading-relaxed text-foreground sm:text-lg">
          “{item?.quote}”
        </blockquote>
      </div>

      {/* Author & Project Metadata */}
      <div className="mt-7 border-t border-border/80 pt-5">
        <div className="flex items-center gap-3.5">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-accent/40 bg-slate-900">
            {item?.avatar ? (
              <img
                src={item.avatar}
                alt={item?.name ?? "Client portrait"}
                loading="lazy"
                className="h-full w-full object-cover object-top"
              />
            ) : null}
          </div>

          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-foreground sm:text-base">
              {item?.name}
            </p>
            <p className="truncate text-xs text-muted">{item?.role}</p>
          </div>
        </div>

        {item?.project ? (
          <p className="mt-3.5 inline-flex rounded-full border border-border bg-background/70 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
            {item.project}
          </p>
        ) : null}
      </div>
    </motion.article>
  );
}

export default TestimonialCard;