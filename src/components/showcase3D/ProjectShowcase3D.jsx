import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import ShowcaseViewport from "./ShowcaseViewport";
import ShowcaseZoneList from "./ShowcaseZoneList";
import { showcase3DContent } from "../../data/showcase3D.js";
// import { showcase3DContent } from "../../data/showcase3D";

function ProjectShowcase3D() {
  const zones = Array.isArray(showcase3DContent?.zones) ? showcase3DContent.zones : [];
  const modes = Array.isArray(showcase3DContent?.cameraModes)
    ? showcase3DContent.cameraModes
    : [];

  const [activeIndex, setActiveIndex] = useState(0);
  const [activeModeId, setActiveModeId] = useState(modes[0]?.id ?? "masterplan");

  const activeZone = zones[activeIndex] ?? zones[0];

  return (
    <section
      aria-labelledby="showcase-3d-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end"
        >
          <div>
            <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              {showcase3DContent?.eyebrow ?? "Interactive 3D Experience"}
            </span>

            <h2
              id="showcase-3d-heading"
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {showcase3DContent?.title ?? "Explore Asmi Garden City in"}{" "}
              <span className="text-accent">
                {showcase3DContent?.titleAccent ?? "3D"}
              </span>
            </h2>

            {showcase3DContent?.description ? (
              <p className="mt-2.5 max-w-2xl text-sm leading-6 text-muted sm:text-base">
                {showcase3DContent.description}
              </p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              to={showcase3DContent?.fullscreenLink ?? "/3d-tour"}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
            >
              <span>{showcase3DContent?.fullscreenLabel ?? "Enter Fullscreen 3D"}</span>
              <ArrowUpRight size={16} />
            </Link>

            <Link
              to={showcase3DContent?.visitLink ?? "/contact"}
              className="inline-flex items-center gap-2 rounded-xl border border-accent/50 bg-accent/15 px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-accent hover:text-white"
            >
              <span>{showcase3DContent?.visitLabel ?? "Schedule Site Visit"}</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.div>

        {/* Split Layout */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ShowcaseViewport
              zone={activeZone}
              cameraModes={modes}
              activeModeId={activeModeId}
              onSelectMode={setActiveModeId}
              phaseBadge={showcase3DContent?.phaseBadge}
            />
          </div>

          <div className="lg:col-span-4">
            <ShowcaseZoneList
              zones={zones}
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectShowcase3D;