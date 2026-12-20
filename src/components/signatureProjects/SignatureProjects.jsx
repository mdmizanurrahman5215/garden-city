import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import FeaturedProjectCard from "./FeaturedProjectCard";
import CompactProjectCard from "./CompactProjectCard";
import { signatureProjectsContent } from "../../data/signatureProjects";

function SignatureProjects() {
  const items = Array.isArray(signatureProjectsContent?.items)
    ? signatureProjectsContent.items
    : [];

  return (
    <section
      aria-labelledby="signature-projects-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              {signatureProjectsContent?.eyebrow ?? "Signature Portfolio"}
            </span>

            <h2
              id="signature-projects-heading"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {signatureProjectsContent?.title ?? "Our Signature Projects"}
              {signatureProjectsContent?.titleAccent ? (
                <span className="mt-1 block text-accent">
                  {signatureProjectsContent.titleAccent}
                </span>
              ) : null}
            </h2>
          </div>

          <div className="flex max-w-md flex-col items-start gap-4 lg:flex-row lg:items-center lg:gap-6">
            {signatureProjectsContent?.description ? (
              <p className="text-sm leading-6 text-muted">
                {signatureProjectsContent.description}
              </p>
            ) : null}

            <Link
              to={signatureProjectsContent?.buttonLink ?? "/projects"}
              className="group inline-flex shrink-0 items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>
                {signatureProjectsContent?.buttonLabel ?? "View All Projects"}
              </span>
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </motion.div>

        {/* Asymmetric Portfolio Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="lg:col-span-6">
            <FeaturedProjectCard
              project={signatureProjectsContent?.featured}
            />
          </div>

          <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
            {items.map((project, index) => (
              <CompactProjectCard
                key={project?.id ?? index}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default SignatureProjects;