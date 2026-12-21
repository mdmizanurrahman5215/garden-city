import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ConciergeBell,
  DraftingCompass,
  ShieldCheck,
} from "lucide-react";

const iconMap = {
  ruler: DraftingCompass,
  building: Building2,
  shield: ShieldCheck,
  concierge: ConciergeBell,
};

function ServiceSelectorItem({ service, isActive, onSelect, index = 0 }) {
  if (!service) return null;

  const Icon = iconMap[service?.icon] ?? DraftingCompass;

  return (
    <motion.div
      initial={{ opacity: 0, x: -18 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: 0.06 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <button
        type="button"
        onClick={() => onSelect?.(index)}
        aria-pressed={isActive}
        className={`group relative w-full overflow-hidden rounded-2xl border p-5 text-left transition-all duration-300 ${
          isActive
            ? "border-accent/70 bg-surface shadow-lg shadow-accent/10"
            : "border-border bg-surface/75 hover:border-accent/45 hover:bg-surface"
        }`}
      >
        {/* Left active gold bar */}
        <span
          aria-hidden="true"
          className={`absolute inset-y-0 left-0 w-1 bg-accent transition-transform duration-300 ${
            isActive ? "scale-y-100" : "scale-y-0 group-hover:scale-y-50"
          }`}
        />

        <div className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-4">
            <span
              className={`font-serif text-xl font-medium transition-colors sm:text-2xl ${
                isActive ? "text-accent" : "text-muted/70 group-hover:text-accent"
              }`}
            >
              {service?.number ?? String(index + 1).padStart(2, "0")}
            </span>

            <div className="min-w-0">
              <h3 className="font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
                {service?.title}
              </h3>

              {service?.summary ? (
                <p
                  className={`mt-1.5 text-xs leading-5 text-muted sm:text-sm ${
                    isActive ? "line-clamp-none" : "line-clamp-2"
                  }`}
                >
                  {service.summary}
                </p>
              ) : null}

              {isActive && service?.linkTo ? (
                <Link
                  to={service.linkTo}
                  onClick={(e) => e.stopPropagation()}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-accent transition-colors hover:underline"
                >
                  <span>{service?.linkLabel ?? "Learn More"}</span>
                  <ArrowRight size={13} />
                </Link>
              ) : null}
            </div>
          </div>

          <span
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors ${
              isActive
                ? "border-accent/40 bg-accent/15 text-accent"
                : "border-border bg-background/70 text-muted group-hover:text-accent"
            }`}
          >
            <Icon size={17} strokeWidth={1.75} />
          </span>
        </div>
      </button>
    </motion.div>
  );
}

export default ServiceSelectorItem;