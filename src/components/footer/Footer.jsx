import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUp, Clock, Mail, MapPin, Phone } from "lucide-react";

import FooterLinkColumn from "./FooterLinkColumn";
import { footerContent } from "../../data/footer";
import defaultLogo from "../../assets/logo.jpeg";
import backgroundImage from "../../assets/background.png";

const copper = {
  primary: "#FF875F",
  deep: "#C66B42",
  soft: "#FFC2A5",
};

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
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      aria-label="Site footer"
      className="relative isolate overflow-hidden bg-[#0A111A] p-3 text-slate-200 sm:p-5 lg:p-6"
    >
      {/* Inner Architectural Framed Container */}
      <div
        className="relative mx-auto max-w-[1440px] overflow-hidden rounded-xl border bg-gradient-to-br from-[#0D1623] via-[#0B121D] to-[#11151B] shadow-2xl shadow-black/50"
        style={{ borderColor: "rgba(198, 107, 66, 0.45)" }}
      >
        {/* Subtle Architectural Blueprint Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.35) 1px, transparent 1px)",
            backgroundSize: "96px 96px",
          }}
        />

        {/* Warm Copper Ambient Glow (Right Side) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-1/3 -z-10 h-[360px] w-[360px] rounded-full blur-[120px]"
          style={{ backgroundColor: "rgba(255, 135, 95, 0.14)" }}
        />

        {/* Blended Watermark Background Image (White BG Removed via Blend + Mask) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <img
            src={backgroundImage}
            alt=""
            className="h-full w-full object-cover object-right opacity-[0.16] invert mix-blend-screen"
            style={{
              WebkitMaskImage:
                "radial-gradient(ellipse 68% 72% at 74% 52%, rgba(0,0,0,1) 18%, rgba(0,0,0,0) 78%)",
              maskImage:
                "radial-gradient(ellipse 68% 72% at 74% 52%, rgba(0,0,0,1) 18%, rgba(0,0,0,0) 78%)",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#0B121D] via-[#0B121D]/80 to-[#0B121D]/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A111A] via-transparent to-[#0A111A]/55" />
        </div>

        {/* Main Content */}
        <div className="relative z-10 px-6 pb-8 pt-12 sm:px-10 lg:px-14 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
          >
            {/* Left Brand & Contact Column */}
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3.5">
                <Link
                  to="/"
                  aria-label="Asmi Garden City Home"
                  className="group flex h-16 w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 bg-white p-1.5 shadow-lg shadow-black/30 transition-transform duration-300 hover:-translate-y-0.5"
                  style={{
                    borderColor: copper.deep,
                    boxShadow: "0 0 22px rgba(255, 135, 95, 0.2)",
                  }}
                >
                  <img
                    src={defaultLogo}
                    alt="Asmi Garden City Official Logo"
                    className="h-full w-full object-contain"
                  />
                </Link>

                <div className="min-w-0">
                  <p className="font-display text-lg font-semibold tracking-tight text-white">
                    {footerContent?.brand?.name ?? "Asmi Garden City"}
                  </p>
                  <span
                    className="mt-1 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em]"
                    style={{
                      borderColor: "rgba(255, 135, 95, 0.45)",
                      backgroundColor: "rgba(255, 135, 95, 0.1)",
                      color: copper.soft,
                    }}
                  >
                    {footerContent?.brand?.tag ?? "Master-Planned Sanctuary"}
                  </span>
                </div>
              </div>

              {footerContent?.brand?.description ? (
                <p className="mt-4 max-w-md text-sm leading-6 text-slate-300/90">
                  {footerContent.brand.description}
                </p>
              ) : null}

              {contact ? (
                <div className="mt-6 space-y-2.5 text-xs text-slate-200/90">
                  <p className="flex items-start gap-2.5">
                    <MapPin
                      size={15}
                      className="mt-0.5 shrink-0"
                      style={{ color: copper.primary }}
                    />
                    <span>{contact.address}</span>
                  </p>

                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    <a
                      href={`tel:${contact.phone?.replace(/\s+/g, "")}`}
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#FFC2A5]"
                    >
                      <Phone size={14} style={{ color: copper.primary }} />
                      <span>{contact.phone}</span>
                    </a>

                    <a
                      href={`mailto:${contact.email}`}
                      className="inline-flex items-center gap-2 transition-colors hover:text-[#FFC2A5]"
                    >
                      <Mail size={14} style={{ color: copper.primary }} />
                      <span>{contact.email}</span>
                    </a>
                  </div>

                  <p className="flex items-center gap-2 text-slate-300/80">
                    <Clock size={14} style={{ color: copper.primary }} />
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
                      className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm transition-all hover:border-[#FF875F]/70 hover:bg-[#FF875F]/15 hover:text-white"
                    >
                      {social?.label}
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            {/* Right 3 Link Columns */}
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7 lg:pl-8 lg:pt-2">
              {columns.map((column) => (
                <FooterLinkColumn key={column?.title} column={column} />
              ))}
            </div>
          </motion.div>

          {/* Bottom Legal & Top Button Strip */}
          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300/80 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <p>
                © {year} {footerContent?.copyright ?? "Asmi Garden City."}
              </p>

              {footerContent?.note ? (
                <p className="text-[11px] text-slate-400/80">
                  {footerContent.note}
                </p>
              ) : null}
            </div>

            <div className="flex flex-wrap items-center gap-5">
              {legalLinks.map((item) => (
                <Link
                  key={item?.to}
                  to={item?.to ?? "/"}
                  className="transition-colors hover:text-[#FFC2A5]"
                >
                  {item?.label}
                </Link>
              ))}

              <button
                type="button"
                onClick={scrollToTop}
                aria-label="Scroll back to top"
                className="inline-flex items-center gap-1.5 rounded-full border bg-white/5 px-4 py-1.5 font-medium text-white backdrop-blur-sm transition-all hover:bg-[#FF875F]/20 hover:shadow-[0_0_16px_rgba(255,135,95,0.3)]"
                style={{ borderColor: "rgba(255, 135, 95, 0.45)" }}
              >
                <span>Top</span>
                <ArrowUp size={13} style={{ color: copper.primary }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;