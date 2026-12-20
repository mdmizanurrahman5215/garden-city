import { motion } from "framer-motion";

function AboutStatCard({ stat, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.5,
        delay: 0.07 * index,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-surface px-5 py-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-accent/50"
    >
      <p className="font-display text-2xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-3xl">
        {stat?.value ?? "0"}
      </p>
      <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
        {stat?.label ?? ""}
      </p>
      <span
        aria-hidden="true"
        className="mx-auto mt-4 block h-0.5 w-8 rounded-full bg-accent/50 transition-all duration-300 group-hover:w-14 group-hover:bg-accent"
      />
    </motion.div>
  );
}

export default AboutStatCard;