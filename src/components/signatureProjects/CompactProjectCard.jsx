import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin } from "lucide-react";

function CompactProjectCard({ project, index = 0 }) {
  if (!project) return null;
  const slug = project?.slug ?? "";

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.55,
        delay: 0.1 * (index + 1),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-1 flex-col overflow-hidden rounded-[22px] border border-border bg-surface transition-all duration-300 hover:border-accent/55 hover:shadow-xl hover:shadow-black/10 dark:hover:shadow-black/40"
    >
      {/* Clamped Image Top */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-900 sm:h-48">
        {project?.image ? (
          <img
            src={project.image}
            alt={project?.title ?? "Signature project"}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-slate-800 to-slate-950" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-slate-950/25"
        />

        {/* Overlay Badges */}
        <div className="absolute inset-x-4 top-4 flex flex-wrap items-center justify-between gap-2">
          {project?.status ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-slate-950/65 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              {project.status}
            </span>
          ) : null}

          {project?.tag ? (
            <span className="rounded-full border border-white/20 bg-slate-950/55 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-white/85 backdrop-blur-md">
              {project.tag}
            </span>
          ) : null}
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          {project?.location ? (
            <p className="flex items-center gap-1.5 text-xs font-medium text-muted">
              <MapPin size={13} className="text-accent" />
              <span>{project.location}</span>
            </p>
          ) : null}

          <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-2xl">
            {project?.title ?? "Project"}
          </h3>

          {project?.subtitle ? (
            <p className="mt-1 text-xs leading-5 text-muted sm:text-sm">
              {project.subtitle}
            </p>
          ) : null}
        </div>

        <Link
          to={slug ? `/projects/${encodeURIComponent(slug)}` : "/projects"}
          className="group/link mt-5 inline-flex w-fit items-center gap-2.5 text-sm font-semibold text-foreground transition-colors duration-300 hover:text-accent"
        >
          <span>{project?.ctaLabel ?? "View Project"}</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent/15 text-accent transition-all duration-300 group-hover/link:bg-accent group-hover/link:text-white">
            <ArrowUpRight
              size={14}
              className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
            />
          </span>
        </Link>
      </div>
    </motion.article>
  );
}

export default CompactProjectCard;