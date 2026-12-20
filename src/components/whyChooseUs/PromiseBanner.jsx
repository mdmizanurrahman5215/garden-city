import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

function PromiseBanner({ banner }) {
  if (!banner) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
      className="group relative min-h-[200px] w-full overflow-hidden rounded-2xl border border-border bg-slate-950 sm:h-52"
    >
      {/* Clamped Background Image */}
      <div className="absolute inset-0 overflow-hidden">
        {banner?.image ? (
          <img
            src={banner.image}
            alt={banner?.title ?? "The Asmi Promise"}
            loading="lazy"
            className="h-full w-full object-cover object-center opacity-65 transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-r from-slate-900 via-slate-800 to-slate-950" />
        )}

        {/* Editorial Dark Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/80 to-slate-950/45"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col justify-between gap-4 p-6 sm:flex-row sm:items-end sm:p-7">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
            <span className="h-px w-6 bg-accent" />
            {banner?.eyebrow ?? "The Asmi Promise"}
          </span>

          <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-white sm:text-2xl">
            {banner?.title ?? "Crafted with Uncompromising Excellence"}
          </h3>

          {banner?.meta ? (
            <p className="mt-1.5 flex items-center gap-2 text-xs font-medium text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {banner.meta}
            </p>
          ) : null}
        </div>

        <Link
          to={banner?.buttonLink ?? "/projects"}
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full border border-white/25 bg-slate-950/65 px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md transition-all duration-300 hover:border-accent hover:bg-accent"
        >
          <span>{banner?.buttonLabel ?? "View Project Standards"}</span>
          <ArrowUpRight
            size={15}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </Link>
      </div>
    </motion.div>
  );
}

export default PromiseBanner;