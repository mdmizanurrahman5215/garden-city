import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Mail } from "lucide-react";

import { newsletterContent } from "../../data/newsletter";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function NewsletterSubscription() {
  const topics = Array.isArray(newsletterContent?.topics)
    ? newsletterContent.topics
    : [];

  const [email, setEmail] = useState("");
  const [selectedTopics, setSelectedTopics] = useState(
    topics.length > 0 ? [topics[0]] : []
  );
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = email.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setError("Please enter a valid email address.");
      return;
    }

    setError("");
    setSubscribed(true);
  };

  const handleReset = () => {
    setEmail("");
    setError("");
    setSubscribed(false);
  };

  return (
    <section
      id="newsletter"
      aria-labelledby="newsletter-heading"
      className="relative overflow-hidden border-t border-border/60 bg-background py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[26px] border border-accent/35 bg-surface p-7 shadow-2xl shadow-black/10 dark:shadow-black/40 sm:p-10 lg:p-12"
        >
          {/* Subtle Architectural Grid Accent */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="mb-3 inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                <span className="h-px w-8 bg-accent" />
                {newsletterContent?.eyebrow ?? "Private Dispatch"}
              </span>

              <h2
                id="newsletter-heading"
                className="font-display text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl lg:text-4xl"
              >
                {newsletterContent?.title ?? "Receive Quarterly Masterplan"}{" "}
                <span className="text-accent">
                  {newsletterContent?.titleAccent ?? "Updates"}
                </span>
              </h2>

              {newsletterContent?.description ? (
                <p className="mt-3 max-w-xl text-sm leading-6 text-muted sm:text-base">
                  {newsletterContent.description}
                </p>
              ) : null}

              {topics.length > 0 && !subscribed ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {topics.map((topic) => {
                    const isSelected = selectedTopics.includes(topic);
                    return (
                      <button
                        key={topic}
                        type="button"
                        onClick={() => toggleTopic(topic)}
                        aria-pressed={isSelected}
                        className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                          isSelected
                            ? "border-accent bg-accent/15 text-accent"
                            : "border-border bg-background/70 text-muted hover:border-accent/45 hover:text-foreground"
                        }`}
                      >
                        {topic}
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {/* Right Form */}
            <div className="lg:col-span-6">
              {subscribed ? (
                <div className="flex flex-col items-start gap-3 rounded-2xl border border-accent/40 bg-background/80 p-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/15 text-accent">
                      <CheckCircle2 size={20} />
                    </span>
                    <div>
                      <p className="font-display text-base font-semibold text-foreground">
                        You are on the list
                      </p>
                      <p className="mt-0.5 text-xs text-muted">
                        Dispatches will be sent to{" "}
                        <span className="font-medium text-foreground">{email}</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="rounded-full border border-border bg-surface px-4 py-2 text-xs font-semibold text-foreground transition-colors hover:border-accent hover:text-accent"
                  >
                    Use Another Email
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <div className="relative flex-1">
                      <Mail
                        size={17}
                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                      />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError("");
                        }}
                        placeholder={
                          newsletterContent?.placeholder ?? "Enter your email address"
                        }
                        aria-label="Email address"
                        className="w-full rounded-full border border-border bg-background py-3.5 pl-11 pr-5 text-sm text-foreground placeholder:text-muted/60 focus:border-accent focus:outline-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:brightness-110"
                    >
                      <span>{newsletterContent?.buttonLabel ?? "Subscribe"}</span>
                      <ArrowRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    </button>
                  </div>

                  {error ? (
                    <p role="alert" className="pl-2 text-xs font-medium text-rose-400">
                      {error}
                    </p>
                  ) : null}

                  {newsletterContent?.privacyNote ? (
                    <p className="pl-2 text-xs text-muted">
                      {newsletterContent.privacyNote}
                    </p>
                  ) : null}
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default NewsletterSubscription;