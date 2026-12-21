import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";

import FooterLinkColumn from "./FooterLinkColumn";
import { footerContent } from "../../data/footer";

function Footer() {
  const columns = Array.isArray(footerContent?.columns)
    ? footerContent.columns
    : [];
  const socials = Array.isArray(footerContent?.socials)
    ? footerContent.socials
    : [];
  const legalLinks = Array.isArray(footerContent?.legalLinks)
    ? footerContent.legalLinks
    : [];
  const contact = footerContent?.contact;

  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      aria-label="Site footer"
      className="relative overflow-hidden border-t border-border/70 bg-slate-950 text-slate-200"
    >
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        {/* Main Grid */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12"
        >
          {/* Brand & Desk Details */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/35 bg-accent/10 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
              {footerContent?.brand?.tag ?? "Master-Planned Sanctuary"}
            </span>

            <Link
              to="/"
              className="mt-4 block font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              {footerContent?.brand?.name ?? "Asmi Garden City"}
            </Link>

            {footerContent?.brand?.description ? (
              <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
                {footerContent.brand.description}
              </p>
            ) : null}

            {contact ? (
              <div className="mt-6 space-y-2.5 text-xs text-slate-300">
                <p className="flex items-start gap-2.5">
                  <MapPin size={15} className="mt-0.5 shrink-0 text-accent" />
                  <span>{contact.address}</span>
                </p>
                <div className="flex flex-wrap gap-x-5 gap-y-2">
                  <a
                    href={`tel:${contact.phone?.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <Phone size={14} className="text-accent" />
                    <span>{contact.phone}</span>
                  </a>
                  <a
                    href={`mailto:${contact.email}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                  >
                    <Mail size={14} className="text-accent" />
                    <span>{contact.email}</span>
                  </a>
                </div>
                <p className="flex items-center gap-2 text-slate-400">
                  <Clock size={14} className="text-accent" />
                  <span>{contact.hours}</span>
                </p>
              </div>
            ) : null}

            {socials.length > 0 ? (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                {socials.map((social) => (
                  <a
                    key={social?.label}
                    href={social?.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-accent hover:text-accent"
                  >
                    {social?.label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>

          {/* Link Columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            {columns.map((column) => (
              <FooterLinkColumn key={column?.title} column={column} />
            ))}
          </div>
        </motion.div>

        {/* Bottom Legal Strip */}
        <div className="mt-14 flex flex-col justify-between gap-4 border-t border-white/10 pt-7 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="space-y-1">
            <p>
              © {year} {footerContent?.copyright ?? "Asmi Garden City."}
            </p>
            {footerContent?.note ? (
              <p className="text-[11px] text-slate-500">{footerContent.note}</p>
            ) : null}
          </div>

          <div className="flex flex-wrap items-center gap-5">
            {legalLinks.map((item) => (
              <Link
                key={item?.to}
                to={item?.to ?? "/"}
                className="transition-colors hover:text-accent"
              >
                {item?.label}
              </Link>
            ))}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-medium text-slate-200 transition-colors hover:border-accent hover:text-accent"
            >
              <span>Top</span>
              <ArrowUp size={13} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;