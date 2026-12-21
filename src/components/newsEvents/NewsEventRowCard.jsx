import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

function NewsEventRowCard({ item, index = 0 }) {
  if (!item) return null;
  const slug = item?.slug ?? "";

  return (
    <motion.article
      initial={{ opacity: 0, x: 18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: 0.08 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <Link
        to={slug ? `/news/${encodeURIComponent(slug)}` : "/news"}
        className="group flex flex-col gap-4 rounded-[22px] border border-border bg-surface/80 p-4 transition-all duration-300 hover:border-accent/55 hover:bg-surface sm:flex-row sm:items-center sm:p-5"
      >
        {/* Clamped Thumbnail */}
        <div className="relative h-44 w-full shrink-0 overflow-hidden rounded-2xl bg-slate-900 sm:h-32 sm:w-44">
          {item?.image ? (
            <img
              src={item.image}
              alt={item?.title ?? "News item"}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : null}
        </div>

        {/* Details */}
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2.5 text-[11px]">
            <span className="rounded-md border border-accent/35 bg-accent/10 px-2.5 py-0.5 font-mono font-semibold uppercase tracking-[0.14em] text-accent">
              {item?.category ?? "Update"}
            </span>
            {item?.date ? (
              <span className="font-mono text-muted">{item.date}</span>
            ) : null}
          </div>

          <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-accent sm:text-xl">
            {item?.title}
          </h3>

          {item?.excerpt ? (
            <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-muted sm:text-sm">
              {item.excerpt}
            </p>
          ) : null}

          <div className="mt-3 flex items-center justify-between gap-3">
            {item?.venue ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                <MapPin size={13} className="text-accent" />
                {item.venue}
              </span>
            ) : (
              <span />
            )}

            <span className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors group-hover:text-accent">
              <span>Read</span>
              <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

export default NewsEventRowCard;