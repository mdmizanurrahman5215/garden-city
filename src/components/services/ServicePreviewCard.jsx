import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";

function ServicePreviewCard({ service }) {
  if (!service) return null;

  return (
    <div className="group relative flex min-h-[440px] w-full flex-col overflow-hidden rounded-[26px] border border-border bg-slate-950 shadow-2xl shadow-black/15 dark:shadow-black/45 sm:h-[500px] lg:h-[540px]">
      {/* Clamped Architectural Image */}
      <div className="absolute inset-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.img
            key={service?.id ?? "service"}
            src={service?.image ?? ""}
            alt={service?.title ?? "Service preview"}
            loading="lazy"
            initial={{ opacity: 0.35, scale: 1.05 }}
            animate={{ opacity: 0.88, scale: 1 }}
            exit={{ opacity: 0.35, scale: 1.03 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </AnimatePresence>

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/20"
        />
      </div>

      {/* Top Badges */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-2.5 p-5 sm:p-6">
        {service?.topLeftBadge ? (
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/90 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-900 backdrop-blur-md">
            <Sparkles size={12} className="text-accent" />
            {service.topLeftBadge}
          </span>
        ) : null}

        {service?.topRightBadge ? (
          <span className="rounded-full border border-white/20 bg-slate-950/65 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-white backdrop-blur-md">
            {service.topRightBadge}
          </span>
        ) : null}
      </div>

      {/* Bottom Overview & CTAs */}
      <div className="relative z-10 mt-auto p-6 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={service?.id ? `${service.id}-meta` : "meta"}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
              {service?.previewEyebrow ?? "Service Overview"}
            </p>

            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              {service?.previewTitle ?? service?.title}
            </h3>

            {Array.isArray(service?.highlights) && service.highlights.length > 0 ? (
              <p className="mt-2.5 text-xs text-white/80 sm:text-sm">
                {service.highlights.join(" • ")}
              </p>
            ) : null}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to={service?.primaryCtaTo ?? "/contact"}
                className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white transition-all duration-300 hover:brightness-110 sm:text-sm"
              >
                <span>{service?.primaryCtaLabel ?? "Consult Our Team"}</span>
                <ArrowRight size={15} />
              </Link>

              {service?.secondaryCtaTo ? (
                <Link
                  to={service.secondaryCtaTo}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/60 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-accent hover:text-accent sm:text-sm"
                >
                  <span>{service?.secondaryCtaLabel ?? "View Details"}</span>
                  <ArrowUpRight size={15} />
                </Link>
              ) : null}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default ServicePreviewCard;