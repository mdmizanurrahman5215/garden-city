import { motion } from "framer-motion";
import {
  Compass,
  KeyRound,
  Leaf,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const iconMap = {
  compass: Compass,
  "shield-check": ShieldCheck,
  leaf: Leaf,
  "key-round": KeyRound,
};

function WhyChooseCard({ item, index = 0 }) {
  const Icon = iconMap[item?.icon] ?? Sparkles;
  const formattedNumber =
    item?.number ?? String(index + 1).padStart(2, "0");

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
      className="group relative flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/60 hover:shadow-xl hover:shadow-black/15 dark:hover:shadow-black/45"
    >
      {/* Top hover accent line */}
      <span
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 rounded-t-2xl bg-accent transition-transform duration-500 group-hover:scale-x-100"
      />

      <div className="mb-5 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
          <Icon size={20} strokeWidth={1.75} />
        </div>

        <span className="font-mono text-xs font-semibold tracking-[0.2em] text-muted transition-colors duration-300 group-hover:text-accent">
          {formattedNumber}
        </span>
      </div>

      <h3 className="font-display text-lg font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-xl">
        {item?.title ?? "Feature"}
      </h3>

      {item?.description ? (
        <p className="mt-2.5 text-sm leading-6 text-muted">
          {item.description}
        </p>
      ) : null}
    </motion.article>
  );
}

export default WhyChooseCard;