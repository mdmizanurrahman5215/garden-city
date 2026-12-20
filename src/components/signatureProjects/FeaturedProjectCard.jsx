import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

function FeaturedProjectCard({ project }) {
  if (!project) return null;
  const slug = project?.slug ?? "";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full min-h-[460px] flex-col overflow-hidden rounded-[26px] border border-accent/40 bg-slate-950 shadow-2xl shadow-black/15 dark:shadow-black/45 lg:min-h-[540px]"
    >
      {/* Clamped Full-Bleed Image */}
      <div className="absolute inset-0 overflow-hidden">
        {project?.image ? (
          <img
            src={project.image}
            alt={project?.title ?? "Featured project"}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/20"
        />
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex h-full flex-col justify-between p-6 sm:p-8">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {project?.status ? (
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/65 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {project.status}
            </span>
          ) : null}

          {project?.tag ? (
            <span className="rounded-full border border-white/20 bg-slate-950/55 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
              {project.tag}
            </span>
          ) : null}
        </div>

        {/* Bottom Details */}
        <div className="pt-20">
          {project?.location ? (
            <p className="flex items-center gap-1.5 text-xs font-medium text-accent sm:text-sm">
              <MapPin size={14} strokeWidth={1.8} />
              <span>{project.location}</span>
            </p>
          ) : null}

          <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {project?.title ?? "Signature Project"}
          </h3>

          {Array.isArray(project?.highlights) && project.highlights.length > 0 ? (
            <p className="mt-3 inline-flex flex-wrap items-center gap-2 rounded-full border border-white/15 bg-slate-950/55 px-4 py-1.5 text-xs text-white/80 backdrop-blur-sm">
              {project.highlights.join(" • ")}
            </p>
          ) : null}

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
            <Link
              to={slug ? `/projects/${encodeURIComponent(slug)}` : "/projects"}
              className="group/cta inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors duration-300 hover:text-accent"
            >
              <span>{project?.ctaLabel ?? "Explore Residence Details"}</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white transition-transform duration-300 group-hover/cta:scale-105">
                <ArrowUpRight
                  size={17}
                  className="transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                />
              </span>
            </Link>

            {project?.price ? (
              <div className="text-right">
                <span className="block text-[11px] uppercase tracking-[0.14em] text-white/60">
                  {project?.priceLabel ?? "Starting at"}
                </span>
                <span className="font-display text-lg font-semibold text-white sm:text-xl">
                  {project.price}
                </span>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default FeaturedProjectCard;