import { motion } from "framer-motion";
import { Compass, MapPin, ShieldCheck, Sparkles } from "lucide-react";

const iconMap = {
  compass: Compass,
  "map-pin": MapPin,
  "shield-check": ShieldCheck,
};

function AboutHighlightCard({ item, index = 0 }) {
  const Icon = iconMap[item?.icon] ?? Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: 0.08 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex items-start gap-4 rounded-2xl border border-border bg-surface p-4 transition-all duration-300 hover:border-accent/50 hover:shadow-md dark:hover:shadow-black/30 sm:p-5"
    >
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
        <Icon size={20} strokeWidth={1.75} />
      </div>

      <div>
        <h3 className="font-display text-base font-semibold tracking-tight text-foreground sm:text-lg">
          {item?.title ?? "Highlight"}
        </h3>
        {item?.description ? (
          <p className="mt-1 text-sm leading-6 text-muted">
            {item.description}
          </p>
        ) : null}
      </div>
    </motion.div>
  );
}

export default AboutHighlightCard;