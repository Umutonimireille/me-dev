"use client";

import { useState, FormEvent } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mail, Send, MapPin, CheckCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { personal } from "@/lib/data";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

async function submitForm(data: { name: string; email: string; message: string }) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to send");
}

const contactLinks = [
  {
    icon: Mail,
    label: "Email",
    value: personal.email,
    href: `mailto:${personal.email}`,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "github.com/Umutonimireille",
    href: personal.github,
    external: true,
  },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "linkedin.com/in/umutoni-mireille",
    href: personal.linkedin,
    external: true,
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Rwanda",
    href: undefined,
  },
];

export function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true });

  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Partial<typeof form>>({});

  function validate() {
    const errs: Partial<typeof form> = {};
    if (!form.name.trim()) errs.name = "Name is required";
    if (!form.email.trim()) errs.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = "Invalid email";
    if (!form.message.trim()) errs.message = "Message is required";
    return errs;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setStatus("sending");
    try {
      await submitForm(form);
      setStatus("sent");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <SectionWrapper id="contact">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Contact"
          title="Let's work together."
          subtitle="Open to full-time roles, contract projects, and interesting collaborations. I respond within 24 hours."
        />

        <div ref={sectionRef} className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <div className="space-y-6">
            {contactLinks.map((link, i) => (
              <motion.div
                key={link.label}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="flex items-center gap-4"
              >
                <div className="w-11 h-11 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center shrink-0">
                  <link.icon size={18} className="text-indigo-400" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold mb-0.5">
                    {link.label}
                  </p>
                  {link.href ? (
                    <Link
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="text-sm text-slate-300 hover:text-indigo-400 transition-colors"
                    >
                      {link.value}
                    </Link>
                  ) : (
                    <p className="text-sm text-slate-300">{link.value}</p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Availability note */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.5 }}
              className="mt-8 p-5 rounded-xl bg-indigo-600/10 border border-indigo-500/20"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm font-semibold text-emerald-400">Currently available</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">
                Available for full-time roles and remote contract work.
                Based in Rwanda — open to international opportunities.
              </p>
            </motion.div>
          </div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {status === "sent" ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-10 rounded-xl bg-slate-900/60 border border-slate-800/80">
                <CheckCircle size={48} className="text-emerald-400 mb-4" />
                <h3 className="text-xl font-bold text-slate-100 mb-2">Message sent!</h3>
                <p className="text-slate-400 text-sm">
                  Thanks for reaching out. I&apos;ll get back to you soon.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 text-sm text-indigo-400 hover:text-indigo-300 transition-colors"
                >
                  Send another
                </button>
              </div>
            ) : (
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                className="space-y-5 p-6 md:p-8 rounded-xl bg-slate-900/60 border border-slate-800/80"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <Field
                    label="Name"
                    id="name"
                    type="text"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(v) => setForm((f) => ({ ...f, name: v }))}
                    error={errors.name}
                  />
                  <Field
                    label="Email"
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(v) => setForm((f) => ({ ...f, email: v }))}
                    error={errors.email}
                  />
                </div>
                <Field
                  label="Message"
                  id="message"
                  type="textarea"
                  placeholder="Tell me about your project or opportunity..."
                  value={form.message}
                  onChange={(v) => setForm((f) => ({ ...f, message: v }))}
                  error={errors.message}
                  rows={5}
                />

                {status === "error" && (
                  <p className="text-sm text-rose-400">
                    Something went wrong. Please try emailing me directly at{" "}
                    <a href={`mailto:${personal.email}`} className="underline hover:text-rose-300">
                      {personal.email}
                    </a>
                  </p>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={status === "sending"}
                  className="w-full justify-center"
                  icon={<Send size={16} />}
                >
                  {status === "sending" ? "Sending…" : "Send Message"}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function Field({
  label,
  id,
  type,
  placeholder,
  value,
  onChange,
  error,
  rows,
}: {
  label: string;
  id: string;
  type: "text" | "email" | "textarea";
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  rows?: number;
}) {
  const base =
    "w-full bg-slate-800/60 border rounded-lg px-4 py-3 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-colors";
  const borderClass = error
    ? "border-rose-500/60 focus:border-rose-500/60"
    : "border-slate-700/60 focus:border-indigo-500/40";

  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold text-slate-400 mb-2">
        {label}
      </label>
      {type === "textarea" ? (
        <textarea
          id={id}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={rows ?? 4}
          className={`${base} ${borderClass} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${base} ${borderClass}`}
        />
      )}
      {error && <p className="mt-1.5 text-xs text-rose-400">{error}</p>}
    </div>
  );
}
