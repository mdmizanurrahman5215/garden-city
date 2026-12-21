import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const initialValues = {
  fullName: "",
  phone: "",
  email: "",
  project: "",
  message: "",
};

function InquiryFormCard({ projectOptions = [] }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (field) => (e) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!values.fullName.trim() || !values.phone.trim()) {
      setError("Please enter your name and phone number so our desk can reach you.");
      return;
    }

    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(initialValues);
    setSubmitted(false);
    setError("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-[26px] border border-accent/40 bg-surface/95 p-6 shadow-2xl shadow-black/25 backdrop-blur-md sm:p-8"
    >
      {submitted ? (
        <div className="flex min-h-[340px] flex-col items-center justify-center text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent">
            <CheckCircle2 size={28} />
          </div>

          <h3 className="mt-5 font-display text-2xl font-semibold text-foreground">
            Inquiry Registered
          </h3>
          <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
            Thank you, {values.fullName}. Our allocation advisor will share the
            dossier for{" "}
            <span className="font-medium text-foreground">
              {values.project || "Asmi Garden City"}
            </span>{" "}
            shortly.
          </p>

          <button
            type="button"
            onClick={handleReset}
            className="mt-6 rounded-full border border-border bg-background px-5 py-2.5 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
          >
            Submit Another Inquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div className="mb-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              Request Dossier & Callback
            </p>
            <h3 className="mt-1 font-display text-2xl font-semibold text-foreground">
              Book a Private Consultation
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="inquiry-name"
                className="mb-1.5 block text-xs font-medium text-muted"
              >
                Full Name *
              </label>
              <input
                id="inquiry-name"
                type="text"
                value={values.fullName}
                onChange={handleChange("fullName")}
                placeholder="Your name"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-phone"
                className="mb-1.5 block text-xs font-medium text-muted"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="inquiry-phone"
                type="tel"
                value={values.phone}
                onChange={handleChange("phone")}
                placeholder="+880 1XXX-XXXXXX"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="inquiry-email"
                className="mb-1.5 block text-xs font-medium text-muted"
              >
                Email Address
              </label>
              <input
                id="inquiry-email"
                type="email"
                value={values.email}
                onChange={handleChange("email")}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="inquiry-project"
                className="mb-1.5 block text-xs font-medium text-muted"
              >
                Preferred Project
              </label>
              <select
                id="inquiry-project"
                value={values.project}
                onChange={handleChange("project")}
                className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground focus:border-accent focus:outline-none"
              >
                <option value="">Select development</option>
                {projectOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="inquiry-message"
              className="mb-1.5 block text-xs font-medium text-muted"
            >
              Unit Size or Visit Preference
            </label>
            <textarea
              id="inquiry-message"
              rows={3}
              value={values.message}
              onChange={handleChange("message")}
              placeholder="e.g. 4BHK tower view, payment plan, or weekend walkthrough..."
              className="w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
            />
          </div>

          {error ? (
            <p role="alert" className="text-xs font-medium text-rose-400">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            className="group mt-2 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
          >
            <span>Request Private Briefing</span>
            <ArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </button>
        </form>
      )}
    </motion.div>
  );
}

export default InquiryFormCard;