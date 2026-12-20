import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Building,
  Building2,
  BriefcaseBusiness,
  House,
  Layers2,
  Map,
} from "lucide-react";

const categoryIcons = {
  "building-2": Building2,
  house: House,
  "layers-2": Layers2,
  map: Map,
  "briefcase-business": BriefcaseBusiness,
  building: Building,
};

function CategoryCard({ category }) {
  const Icon = categoryIcons[category?.icon] ?? Building2;
  const slug = category?.slug ?? "";
  const countLabel = category?.propertyCount ?? "Explore";

  return (
    <Link
      to={slug ? `/properties?category=${encodeURIComponent(slug)}` : "/properties"}
      className="group flex h-full flex-col overflow-hidden rounded-[26px] border border-border bg-surface p-2.5 transition-all duration-500 hover:-translate-y-1.5 hover:border-accent/60 hover:shadow-2xl hover:shadow-black/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:shadow-black/45"
    >
      {/* Inset Architectural Photo Frame */}
      <div className="relative aspect-[16/11] w-full overflow-hidden rounded-[20px] bg-slate-900">
        {category?.image ? (
          <img
            src={category.image}
            alt={category?.name ?? "Property category"}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="h-full w-full bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950" />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-slate-950/20"
        />

        {/* Floating Count Pill */}
        <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/65 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          {countLabel}
        </span>

        {/* Floating Action Dial */}
        <span
          aria-hidden="true"
          className="absolute bottom-3.5 right-3.5 flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-slate-950/70 text-white backdrop-blur-md transition-all duration-300 group-hover:scale-105 group-hover:border-accent group-hover:bg-accent"
        >
          <ArrowUpRight
            size={19}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </span>
      </div>

      {/* Editorial Body */}
      <div className="flex flex-1 flex-col justify-between px-3.5 pb-3 pt-5 sm:px-4">
        <div>
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition-colors duration-300 group-hover:bg-accent group-hover:text-white">
              <Icon size={19} strokeWidth={1.8} />
            </div>
            <h3 className="font-display text-xl font-semibold tracking-tight text-foreground transition-colors duration-300 group-hover:text-accent sm:text-2xl">
              {category?.name ?? "Property"}
            </h3>
          </div>

          {category?.description ? (
            <p className="line-clamp-2 text-sm leading-6 text-muted">
              {category.description}
            </p>
          ) : null}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-border/80 pt-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-foreground/80 transition-colors duration-300 group-hover:text-accent">
          <span>Discover More</span>
          <span className="h-px w-8 bg-border transition-all duration-300 group-hover:w-14 group-hover:bg-accent" />
        </div>
      </div>
    </Link>
  );
}

export default CategoryCard;