import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Building2, Store, Trees, Warehouse } from "lucide-react";

const zoneIcons = {
  building: Building2,
  trees: Trees,
  warehouse: Warehouse,
  store: Store,
};

function ShowcaseZoneList({ zones = [], activeIndex = 0, onSelect }) {
  return (
    <div className="flex flex-col gap-3">
      {zones.map((zone, index) => {
        const isActive = index === activeIndex;
        const Icon = zoneIcons[zone?.icon] ?? Building2;

        return (
          <motion.div
            key={zone?.id ?? index}
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06 * index, ease: [0.22, 1, 0.36, 1] }}
          >
            <button
              type="button"
              onClick={() => onSelect?.(index)}
              className={`group w-full rounded-2xl border p-4 text-left transition-all duration-300 sm:p-5 ${
                isActive
                  ? "border-accent bg-surface shadow-lg shadow-accent/10"
                  : "border-border bg-surface/70 hover:border-accent/50 hover:bg-surface"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`font-mono text-xs font-semibold tracking-[0.18em] ${
                        isActive ? "text-accent" : "text-muted"
                      }`}
                    >
                      {zone?.number ?? String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-display text-base font-semibold text-foreground sm:text-lg">
                      {zone?.title}
                    </h3>
                  </div>

                  {zone?.meta ? (
                    <p className="mt-1 text-xs text-muted">{zone.meta}</p>
                  ) : null}
                </div>

                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                    isActive
                      ? "border-accent/40 bg-accent/15 text-accent"
                      : "border-border bg-background/60 text-muted group-hover:text-accent"
                  }`}
                >
                  <Icon size={17} strokeWidth={1.75} />
                </span>
              </div>

              {isActive ? (
                <div className="mt-3 border-t border-border/70 pt-3">
                  {zone?.description ? (
                    <p className="text-xs leading-5 text-muted sm:text-sm">
                      {zone.description}
                    </p>
                  ) : null}

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-md border border-accent/35 bg-accent/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-accent">
                      {zone?.badge ?? "Active View"}
                    </span>

                    <Link
                      to={zone?.actionLink ?? "/3d-tour"}
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-foreground transition-colors hover:text-accent"
                    >
                      <span>{zone?.actionLabel ?? "Explore"}</span>
                      <ArrowUpRight size={14} />
                    </Link>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-xs font-medium text-muted transition-colors group-hover:text-accent">
                  {zone?.actionLabel ?? "Click to Orbit View"} →
                </p>
              )}
            </button>
          </motion.div>
        );
      })}
    </div>
  );
}

export default ShowcaseZoneList;