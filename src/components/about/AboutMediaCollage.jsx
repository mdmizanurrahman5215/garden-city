import { motion } from "framer-motion";
import { Award } from "lucide-react";

function AboutMediaCollage({ primaryImage, secondaryImage, badge }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="relative mx-auto w-full max-w-xl pb-10 lg:mx-0 lg:max-w-none"
    >
      {/* Main Architectural Frame */}
      <div className="relative aspect-[4/5] w-[90%] overflow-hidden rounded-[26px] border border-accent/40 bg-surface shadow-2xl shadow-black/15 dark:shadow-black/45">
        {primaryImage ? (
          <img
            src={primaryImage}
            alt="Asmi Garden City exterior architecture"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-slate-950/15"
        />

        {/* Floating Experience Badge (Matches Demo) */}
        {badge?.value ? (
          <div className="absolute left-4 top-4 flex items-center gap-3 rounded-2xl border border-accent/35 bg-slate-950/80 px-4 py-2.5 text-white shadow-lg backdrop-blur-md sm:left-5 sm:top-5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/40 bg-accent/15 text-accent">
              <Award size={19} strokeWidth={1.8} />
            </div>
            <div>
              <p className="font-display text-lg font-semibold leading-none text-white sm:text-xl">
                {badge.value}
              </p>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75">
                {badge?.label ?? "Years of Excellence"}
              </p>
            </div>
          </div>
        ) : null}
      </div>

      {/* Overlapping Secondary Interior Frame */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-0 right-0 w-[52%] overflow-hidden rounded-2xl border-4 border-background bg-surface shadow-xl ring-1 ring-accent/30 sm:w-[46%]"
      >
        <div className="aspect-[4/3] w-full overflow-hidden">
          {secondaryImage ? (
            <img
              src={secondaryImage}
              alt="Asmi Garden City interior living space"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-105"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-slate-700 to-slate-900" />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

export default AboutMediaCollage;