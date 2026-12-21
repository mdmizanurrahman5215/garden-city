import { motion } from "framer-motion";
import { Quote } from "lucide-react";

function ChairmanPortraitCard({ chairman }) {
  if (!chairman) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group relative overflow-hidden rounded-[26px] border border-accent/40 bg-surface shadow-2xl shadow-black/20 dark:shadow-black/50"
    >
      {/* Clamped Executive Portrait */}
      <div className="relative h-[380px] w-full overflow-hidden bg-slate-950 sm:h-[440px] lg:h-[500px]">
        {chairman?.portrait ? (
          <img
            src={chairman.portrait}
            alt={chairman?.name ?? "Chairman portrait"}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-slate-800 to-slate-950" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-transparent"
        />

        {/* Floating Quote Mark Badge */}
        <div className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/15 bg-slate-950/75 text-accent backdrop-blur-md">
          <Quote size={18} strokeWidth={1.75} />
        </div>

        {/* Nameplate Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
          <p className="font-display text-2xl font-semibold tracking-tight text-white">
            {chairman?.name ?? "Chairman"}
          </p>
          <p className="mt-1 text-xs font-medium uppercase tracking-[0.14em] text-white/75">
            {chairman?.role ?? "Managing Director"}
          </p>
        </div>
      </div>

      {/* Bottom Metrics Strip */}
      {Array.isArray(chairman?.highlights) && chairman.highlights.length > 0 ? (
        <div className="grid grid-cols-3 divide-x divide-border border-t border-border bg-background/70">
          {chairman.highlights.map((metric, idx) => (
            <div key={metric?.label ?? idx} className="px-4 py-3.5 text-center">
              <span className="block font-display text-sm font-semibold text-foreground sm:text-base">
                {metric.value}
              </span>
              <span className="mt-0.5 block text-[11px] text-muted">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      ) : null}
    </motion.div>
  );
}

export default ChairmanPortraitCard;