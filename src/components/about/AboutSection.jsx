import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import AboutMediaCollage from "./AboutMediaCollage";
import AboutHighlightCard from "./AboutHighlightCard";
import AboutStatCard from "./AboutStatCard";
import { aboutSectionContent } from "../../data/aboutSection";

function AboutSection() {
  const highlights = Array.isArray(aboutSectionContent?.highlights)
    ? aboutSectionContent.highlights
    : [];
  const stats = Array.isArray(aboutSectionContent?.stats)
    ? aboutSectionContent.stats
    : [];

  return (
    <section
      aria-labelledby="about-asmi-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Top Centered Eyebrow + Title + Lead (Matches Light Demo & Pairs Cleanly with Dark) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 max-w-3xl text-center lg:mb-16"
        >
          <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
            <span className="h-px w-8 bg-accent" />
            {aboutSectionContent?.eyebrow ?? "About Asmi Garden City"}
            <span className="h-px w-8 bg-accent" />
          </span>

          <h2
            id="about-asmi-heading"
            className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
          >
            {aboutSectionContent?.title ?? "Crafting Timeless Living Spaces Built on Trust"}
          </h2>

          {aboutSectionContent?.description ? (
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              {aboutSectionContent.description}
            </p>
          ) : null}
        </motion.div>

        {/* Main 12-Col Editorial Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <AboutMediaCollage
              primaryImage={aboutSectionContent?.images?.primary}
              secondaryImage={aboutSectionContent?.images?.secondary}
              badge={aboutSectionContent?.badge}
            />
          </div>

          <div className="lg:col-span-7">
            {aboutSectionContent?.story ? (
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="mb-6 text-sm leading-7 text-muted sm:text-base"
              >
                {aboutSectionContent.story}
              </motion.p>
            ) : null}

            <div className="space-y-3.5">
              {highlights.map((item, index) => (
                <AboutHighlightCard
                  key={item?.id ?? index}
                  item={item}
                  index={index}
                />
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 flex flex-wrap items-center gap-5"
            >
              <Link
                to={aboutSectionContent?.buttonLink ?? "/about"}
                className="group inline-flex items-center gap-2.5 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>{aboutSectionContent?.buttonLabel ?? "Discover Our Story"}</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to={aboutSectionContent?.secondaryLink ?? "/projects"}
                className="group inline-flex items-center gap-2 border-b border-accent pb-1 text-sm font-semibold text-foreground transition-colors duration-300 hover:text-accent"
              >
                <span>{aboutSectionContent?.secondaryLabel ?? "Explore Projects"}</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Bottom 4-Column Stats Bar */}
        {stats.length > 0 ? (
          <div className="mt-14 grid grid-cols-2 gap-4 lg:mt-16 lg:grid-cols-4 lg:gap-6">
            {stats.map((stat, index) => (
              <AboutStatCard
                key={stat?.id ?? index}
                stat={stat}
                index={index}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

export default AboutSection;