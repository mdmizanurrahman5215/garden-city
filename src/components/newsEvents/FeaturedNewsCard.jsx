import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";

function FeaturedNewsCard({ article }) {
  if (!article) return null;
  const slug = article?.slug ?? "";

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full min-h-[440px] flex-col overflow-hidden rounded-[26px] border border-accent/40 bg-slate-950 shadow-2xl shadow-black/20 dark:shadow-black/50 lg:min-h-[540px]"
    >
      {/* Clamped Lead Media */}
      <div className="absolute inset-0 overflow-hidden">
        {article?.image ? (
          <img
            src={article.image}
            alt={article?.title ?? "Featured news"}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-slate-800 to-slate-950" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/55 to-slate-950/20"
        />
      </div>

      {/* Top Meta Badges */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-6 sm:p-7">
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-slate-950/75 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-accent backdrop-blur-md">
          {article?.category ?? "Dispatch"}
        </span>

        {article?.tag ? (
          <span className="rounded-full border border-white/15 bg-slate-950/65 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/85 backdrop-blur-md">
            {article.tag}
          </span>
        ) : null}
      </div>

      {/* Bottom Editorial Copy */}
      <div className="relative z-10 mt-auto p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-4 text-xs text-white/70">
          {article?.date ? (
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} className="text-accent" />
              {article.date}
            </span>
          ) : null}
          {article?.readTime ? (
            <span className="inline-flex items-center gap-1.5">
              <Clock size={13} className="text-accent" />
              {article.readTime}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
          {article?.title}
        </h3>

        {article?.excerpt ? (
          <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">
            {article.excerpt}
          </p>
        ) : null}

        <Link
          to={slug ? `/news/${encodeURIComponent(slug)}` : "/news"}
          className="group/cta mt-6 inline-flex items-center gap-3 text-sm font-semibold text-white transition-colors hover:text-accent"
        >
          <span>{article?.ctaLabel ?? "Read Full Story"}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-white transition-transform duration-300 group-hover/cta:scale-105">
            <ArrowUpRight size={17} />
          </span>
        </Link>
      </div>
    </motion.article>
  );
}

export default FeaturedNewsCard;