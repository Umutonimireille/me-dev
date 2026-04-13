"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/SocialIcons";
import { projects } from "@/lib/data";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";

const categoryColors: Record<string, string> = {
  "Civic Tech": "bg-emerald-500/10 text-emerald-300 border-emerald-500/20",
  Healthcare: "bg-rose-500/10 text-rose-300 border-rose-500/20",
  "Government / Healthcare": "bg-amber-500/10 text-amber-300 border-amber-500/20",
  Enterprise: "bg-sky-500/10 text-sky-300 border-sky-500/20",
};

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const isFeatured = index < 2;

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: (index % 3) * 0.1 }}
      className={`group relative p-6 rounded-xl bg-slate-900/60 border border-slate-800/80 card-hover flex flex-col ${
        isFeatured ? "lg:col-span-1" : ""
      }`}
    >
      {/* Category badge */}
      <div className="flex items-center justify-between mb-5">
        <span
          className={`px-2.5 py-1 text-xs font-semibold rounded-full border ${
            categoryColors[project.category] ?? "bg-indigo-500/10 text-indigo-300 border-indigo-500/20"
          }`}
        >
          {project.category}
        </span>

        {/* Links */}
        <div className="flex items-center gap-2">
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-slate-500 hover:text-slate-100 transition-colors"
              aria-label="GitHub"
            >
              <GithubIcon size={16} />
            </a>
          )}
          {project.links.live && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 text-slate-500 hover:text-slate-100 transition-colors"
              aria-label="Live demo"
            >
              <ExternalLink size={16} />
            </a>
          )}
        </div>
      </div>

      {/* Title */}
      <h3
        className="text-lg font-bold text-slate-100 mb-3 group-hover:text-indigo-300 transition-colors leading-snug"
        style={{ fontFamily: "var(--font-display, var(--font-sans))" }}
      >
        {project.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">{project.description}</p>

      {/* Outcome */}
      <div className="flex items-start gap-2 mb-5 p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
        <ArrowRight size={14} className="text-indigo-400 shrink-0 mt-0.5" />
        <p className="text-xs text-slate-300 leading-relaxed">{project.outcome}</p>
      </div>

      {/* Tech stack */}
      <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-800/60">
        {project.tech.map((t) => (
          <span
            key={t}
            className="px-2 py-1 text-xs rounded-md bg-slate-800/80 border border-slate-700/60 text-slate-500"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <SectionWrapper id="projects">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Projects"
          title="Things I've shipped."
          subtitle="Real-world systems built for production  civic platforms, healthcare infrastructure, and enterprise tools."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
