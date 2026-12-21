import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import ChairmanPortraitCard from "./ChairmanPortraitCard";
import { chairmanMessageContent } from "../../data/chairmanMessage";

function ChairmanMessage() {
  const paragraphs = Array.isArray(chairmanMessageContent?.paragraphs)
    ? chairmanMessageContent.paragraphs
    : [];

  return (
    <section
      aria-labelledby="chairman-message-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Executive Portrait */}
          <div className="lg:col-span-5">
            <ChairmanPortraitCard chairman={chairmanMessageContent?.chairman} />
          </div>

          {/* Right Column: Editorial Note */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              {chairmanMessageContent?.eyebrow ?? "Leadership & Vision"}
            </span>

            <h2
              id="chairman-message-heading"
              className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl lg:text-5xl"
            >
              {chairmanMessageContent?.title ?? "Chairman's"}{" "}
              <span className="text-accent">
                {chairmanMessageContent?.titleAccent ?? "Message"}
              </span>
            </h2>

            {chairmanMessageContent?.quote ? (
              <blockquote className="mt-7 rounded-2xl border border-border bg-surface p-6 font-serif text-xl italic leading-relaxed text-foreground sm:p-7 sm:text-2xl">
                “{chairmanMessageContent.quote}”
              </blockquote>
            ) : null}

            <div className="mt-6 space-y-4 text-sm leading-7 text-muted sm:text-base">
              {paragraphs.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-border pt-6">
              <div>
                <p className="font-serif text-2xl italic text-accent">
                  {chairmanMessageContent?.chairman?.signature ?? "Chairman"}
                </p>
                <p className="text-xs text-muted">
                  {chairmanMessageContent?.chairman?.name}
                </p>
              </div>

              <Link
                to={chairmanMessageContent?.ctaLink ?? "/about"}
                className="group inline-flex items-center gap-2.5 rounded-full border border-border bg-surface px-5 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:border-accent hover:bg-accent hover:text-white"
              >
                <span>{chairmanMessageContent?.ctaLabel ?? "Read Our Full Vision"}</span>
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ChairmanMessage;