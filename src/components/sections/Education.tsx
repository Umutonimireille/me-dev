"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import {
  GraduationCap,
  Award,
  ExternalLink,
  Eye,
  Download,
  X,
  Sparkles,
  Users,
  BookOpen,
} from "lucide-react";
import { education, certifications } from "@/lib/data";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";

type Certification = (typeof certifications)[number];

const ISSUERS_COUNT = new Set(certifications.map((c) => c.issuer)).size;

export function Education() {
  const certRef = useRef<HTMLDivElement>(null);
  const certInView = useInView(certRef, { once: true });
  const [preview, setPreview] = useState<Certification | null>(null);

  // The GIZ coaching cert is the "featured" one — leadership signal
  const featured = certifications.find((c) => c.id === "giz-ideation");
  const rest = certifications.filter((c) => c.id !== "giz-ideation");

  return (
    <SectionWrapper id="education">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Education & Certifications"
          title="Where I learned to build."
        />

        {/* ── Education ── */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {education.map((edu, i) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="p-6 rounded-xl bg-slate-900/60 border border-slate-800/80"
            >
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center mb-4">
                <GraduationCap size={18} className="text-indigo-400" />
              </div>
              <h4
                className="font-bold text-slate-100 text-base leading-tight"
                style={{ fontFamily: "var(--font-display, var(--font-sans))" }}
              >
                {edu.degree}
              </h4>
              <p className="text-indigo-400 text-sm font-semibold mt-1">{edu.institution}</p>
              <p className="text-xs text-slate-500 mt-1">{edu.period}</p>
              {edu.description && (
                <p className="text-sm text-slate-400 leading-relaxed mt-3">{edu.description}</p>
              )}
            </motion.div>
          ))}
        </div>

        {/* ── Certifications ── */}
        <div ref={certRef}>
          {/* Section header + stats */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-500">
              Certifications
            </h3>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={certInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <Stat icon={<Award size={11} />} value={certifications.length} label="earned" />
              <div className="w-px h-4 bg-slate-800" />
              <Stat icon={<Users size={11} />} value={ISSUERS_COUNT} label="issuers" />
              <div className="w-px h-4 bg-slate-800" />
              <Stat icon={<Sparkles size={11} />} value="2023–now" label="active" />
            </motion.div>
          </div>

          {/* Featured coaching cert — full width on mobile, 2/3 on lg */}
          {featured && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={certInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="mb-5"
            >
              <FeaturedCard cert={featured} onPreview={setPreview} />
            </motion.div>
          )}

          {/* Remaining certs grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((cert, i) => {
              const hasImage = "imageUrl" in cert && !!cert.imageUrl;
              const hasDownload = "downloadUrl" in cert && !!cert.downloadUrl;
              const hasRole = "role" in cert && !!cert.role;

              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={certInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.1 + i * 0.08 }}
                  className="flex flex-col rounded-2xl bg-slate-900/60 border border-slate-800/80 overflow-hidden group"
                >
                  {/* Thumbnail */}
                  <div className="relative aspect-[16/10] bg-slate-800/60 overflow-hidden">
                    {hasImage ? (
                      <img
                        src={cert.imageUrl as string}
                        alt={cert.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-800/80 to-slate-900/80">
                        <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                          <Award size={22} className="text-cyan-400" />
                        </div>
                        <span className="text-xs text-slate-500 font-medium">{cert.issuer}</span>
                      </div>
                    )}
                    {hasImage && (
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <button
                          onClick={() => setPreview(cert)}
                          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium hover:bg-white/20 transition-colors"
                        >
                          <Eye size={14} />
                          Preview
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Body */}
                  <div className="flex flex-col flex-1 p-4">
                    <div className="flex-1">
                      <h4 className="font-semibold text-slate-100 text-sm leading-snug">
                        {cert.name}
                      </h4>
                      {hasRole && (
                        <span className="inline-block mt-1 text-xs text-cyan-400/80 font-medium">
                          as {(cert as { role: string }).role}
                        </span>
                      )}
                      <p className="text-xs text-indigo-400 mt-1.5">{cert.issuer}</p>
                      <p className="text-xs text-slate-600 mt-0.5">{cert.year}</p>
                    </div>
                    <div className="flex items-center gap-2 mt-3 pt-3 border-t border-slate-800/60">
                      {hasImage && (
                        <button
                          onClick={() => setPreview(cert)}
                          className="flex items-center gap-1.5 text-xs font-medium text-cyan-400 hover:text-cyan-300 px-2.5 py-1.5 rounded-lg bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors"
                        >
                          <Eye size={11} />
                          Preview
                        </button>
                      )}
                      {hasDownload && (
                        <a
                          href={cert.downloadUrl as string}
                          download
                          className="flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 px-2.5 py-1.5 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors"
                        >
                          <Download size={11} />
                          Download
                        </a>
                      )}
                      {cert.url && (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="ml-auto flex items-center gap-1 text-xs text-slate-600 hover:text-slate-400 transition-colors"
                        >
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Always learning card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={certInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: 0.1 + rest.length * 0.08 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700/60 bg-slate-900/30 p-6 gap-3 text-center min-h-[200px]"
            >
              <div className="w-11 h-11 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                <BookOpen size={18} className="text-indigo-400" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-300">Always Learning</p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  More certifications<br />in progress
                </p>
              </div>
              <div className="flex gap-1 mt-1">
                {[0, 1, 2].map((d) => (
                  <motion.div
                    key={d}
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay: d * 0.25 }}
                    className="w-1.5 h-1.5 rounded-full bg-indigo-500"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Preview Modal ── */}
      {preview && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setPreview(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="relative w-full max-w-4xl bg-slate-900 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-slate-100 truncate">{preview.name}</h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  {preview.issuer}
                  {"role" in preview && preview.role && (
                    <span className="text-cyan-400/70">
                      {" · "}as {(preview as { role: string }).role}
                    </span>
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2 ml-6 shrink-0">
                {"downloadUrl" in preview && preview.downloadUrl && (
                  <a
                    href={preview.downloadUrl as string}
                    download
                    className="flex items-center gap-1.5 text-xs font-medium text-indigo-400 hover:text-indigo-300 px-4 py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors"
                  >
                    <Download size={13} />
                    Download
                  </a>
                )}
                <button
                  onClick={() => setPreview(null)}
                  className="p-2 text-slate-500 hover:text-slate-200 transition-colors rounded-xl hover:bg-slate-800"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="overflow-auto max-h-[80vh] bg-slate-950/50">
              {"imageUrl" in preview && preview.imageUrl && (
                <img
                  src={preview.imageUrl as string}
                  alt={`${preview.name} certificate`}
                  className="w-full h-auto block"
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </SectionWrapper>
  );
}

/* ── Sub-components ── */

function Stat({
  icon,
  value,
  label,
}: {
  icon: React.ReactNode;
  value: string | number;
  label: string;
}) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="text-slate-600">{icon}</span>
      <span className="text-xs font-semibold text-slate-300">{value}</span>
      <span className="text-xs text-slate-600">{label}</span>
    </div>
  );
}

function FeaturedCard({
  cert,
  onPreview,
}: {
  cert: Certification;
  onPreview: (c: Certification) => void;
}) {
  const hasImage = "imageUrl" in cert && !!cert.imageUrl;
  const hasDownload = "downloadUrl" in cert && !!cert.downloadUrl;

  return (
    <div className="relative rounded-2xl overflow-hidden border border-indigo-500/20 bg-slate-900/60 group">
      {/* Gradient accent bar */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/60 to-transparent" />

      <div className="flex flex-col md:flex-row">
        {/* Image side */}
        <div className="relative md:w-1/2 aspect-[16/10] md:aspect-auto bg-slate-800/60 overflow-hidden shrink-0">
          {hasImage ? (
            <img
              src={cert.imageUrl as string}
              alt={cert.name}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-900/30 to-slate-900">
              <Award size={40} className="text-indigo-400/40" />
            </div>
          )}
          {hasImage && (
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <button
                onClick={() => onPreview(cert)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium hover:bg-white/20 transition-colors"
              >
                <Eye size={15} />
                Preview Certificate
              </button>
            </div>
          )}
        </div>

        {/* Content side */}
        <div className="flex flex-col justify-between p-6 md:p-8 flex-1">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-indigo-400 mb-3">
              <Users size={11} />
              Leadership · Coaching
            </span>
            <h4
              className="text-xl font-bold text-slate-100 leading-snug"
              style={{ fontFamily: "var(--font-display, var(--font-sans))" }}
            >
              {cert.name}
            </h4>
            {"role" in cert && cert.role && (
              <p className="text-sm text-cyan-400 font-semibold mt-1">
                as {(cert as { role: string }).role}
              </p>
            )}
            <p className="text-sm text-indigo-400 mt-2">{cert.issuer}</p>
            <p className="text-xs text-slate-600 mt-0.5">{cert.year}</p>
            <p className="text-sm text-slate-400 leading-relaxed mt-4">
              Facilitated ideation and rapid prototyping sessions, guiding teams from concept to
              working prototype — a collaboration between GIZ, TechRwanda, and Rwanda Coding Academy.
            </p>
          </div>

          <div className="flex items-center gap-3 mt-6 pt-6 border-t border-slate-800/60">
            {hasImage && (
              <button
                onClick={() => onPreview(cert)}
                className="flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 px-4 py-2 rounded-xl bg-cyan-500/10 hover:bg-cyan-500/20 transition-colors"
              >
                <Eye size={14} />
                Preview
              </button>
            )}
            {hasDownload && (
              <a
                href={cert.downloadUrl as string}
                download
                className="flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 px-4 py-2 rounded-xl bg-indigo-500/10 hover:bg-indigo-500/20 transition-colors"
              >
                <Download size={14} />
                Download
              </a>
            )}
            {cert.url && (
              <a
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="ml-auto flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                <ExternalLink size={12} />
                View credential
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
