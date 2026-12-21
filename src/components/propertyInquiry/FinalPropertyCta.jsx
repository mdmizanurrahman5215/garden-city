import { motion } from "framer-motion";
import { Check, Clock, Mail, Phone } from "lucide-react";

import InquiryFormCard from "./InquiryFormCard";
import { propertyInquiryContent } from "../../data/propertyInquiry";

function FinalPropertyCta() {
  const highlights = Array.isArray(propertyInquiryContent?.highlights)
    ? propertyInquiryContent.highlights
    : [];
  const desk = propertyInquiryContent?.deskInfo;

  return (
    <section
      id="property-inquiry"
      aria-labelledby="property-inquiry-heading"
      className="relative overflow-hidden border-t border-border/60 bg-slate-950 py-20 sm:py-24 lg:py-28"
    >
      {/* Clamped Architectural Backdrop */}
      <div className="absolute inset-0 overflow-hidden">
        {propertyInquiryContent?.backgroundImage ? (
          <img
            src={propertyInquiryContent.backgroundImage}
            alt="Asmi Garden City evening facade"
            loading="lazy"
            className="h-full w-full object-cover opacity-25"
          />
        ) : null}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950/90 to-slate-900/95"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Editorial Pitch */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span className="h-px w-8 bg-accent" />
              {propertyInquiryContent?.eyebrow ?? "Private Allocation & Advisory"}
            </span>

            <h2
              id="property-inquiry-heading"
              className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl"
            >
              {propertyInquiryContent?.title ?? "Reserve Your Residence at"}{" "}
              <span className="text-accent">
                {propertyInquiryContent?.titleAccent ?? "Asmi Garden City"}
              </span>
            </h2>

            {propertyInquiryContent?.description ? (
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
                {propertyInquiryContent.description}
              </p>
            ) : null}

            {highlights.length > 0 ? (
              <ul className="mt-7 space-y-3">
                {highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-slate-200"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent">
                      <Check size={13} strokeWidth={2.4} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : null}

            {desk ? (
              <div className="mt-9 grid grid-cols-1 gap-3 border-t border-white/15 pt-6 text-xs text-slate-300 sm:grid-cols-3">
                <a
                  href={`tel:${desk.phone?.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <Phone size={14} className="text-accent" />
                  <span>{desk.phone}</span>
                </a>
                <a
                  href={`mailto:${desk.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  <Mail size={14} className="text-accent" />
                  <span className="truncate">{desk.email}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <Clock size={14} className="text-accent" />
                  <span>{desk.hours}</span>
                </span>
              </div>
            ) : null}
          </motion.div>

          {/* Right Form Card */}
          <div className="lg:col-span-6">
            <InquiryFormCard
              projectOptions={propertyInquiryContent?.projectOptions}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default FinalPropertyCta;