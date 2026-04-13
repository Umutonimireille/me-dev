"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp } from "lucide-react";
import { experience } from "@/lib/data";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";

interface ExperienceCardProps {
  job: (typeof experience)[number];
  index: number;
  isLast: boolean;
}

function ExperienceCard({ job, index, isLast }: ExperienceCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [expanded, setExpanded] = useState(index === 0);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: index * 0.08 }}
      className="relative flex gap-6"
    >
      {/* Timeline line */}
      <div className="flex flex-col items-center shrink-0 pt-1">
        <div className="w-10 h-10 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center z-10">
          <Briefcase size={16} className="text-indigo-400" />
        </div>
        {!isLast && (
          <div className="w-px flex-1 mt-3 bg-gradient-to-b from-indigo-500/20 to-transparent" />
        )}
      </div>

      {/* Card */}
      <div className="flex-1 pb-10">
        <div className="p-6 rounded-xl bg-slate-900/60 border border-slate-800/80 card-hover">
          {/* Header */}
          <div
            className="flex items-start justify-between gap-4 cursor-pointer"
            onClick={() => setExpanded((v) => !v)}
          >
            <div className="min-w-0">
              <h3
                className="text-lg font-bold text-slate-100 leading-tight"
                style={{ fontFamily: "var(--font-display, var(--font-sans))" }}
              >
                {job.role}
              </h3>
              <p className="text-indigo-400 font-semibold text-sm mt-0.5">{job.company}</p>

              <div className="flex flex-wrap gap-4 mt-2">
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <Calendar size={12} />
                  {job.period}
                </span>
                <span className="flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin size={12} />
                  {job.location}
                </span>
              </div>
            </div>

            <button
              className="shrink-0 p-1.5 text-slate-500 hover:text-slate-300 transition-colors mt-1"
              aria-label={expanded ? "Collapse" : "Expand"}
            >
              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
            </button>
          </div>

          {/* Details */}
          <motion.div
            initial={false}
            animate={{ height: expanded ? "auto" : 0, opacity: expanded ? 1 : 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="mt-4 space-y-2.5">
              {job.highlights.map((hl, i) => (
                <li key={i} className="flex gap-3 text-sm text-slate-400 leading-relaxed">
                  <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-500/60" />
                  {hl}
                </li>
              ))}
            </ul>

            {/* Tech tags */}
            <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-800/80">
              {job.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800/80 border border-slate-700/60 text-slate-400"
                >
                  {t}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}

export function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've built things."
          subtitle="A track record of delivering across healthcare, government, enterprise, and civic tech."
        />

        <div>
          {experience.map((job, i) => (
            <ExperienceCard
              key={job.id}
              job={job}
              index={i}
              isLast={i === experience.length - 1}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
