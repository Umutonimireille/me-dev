"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { skills } from "@/lib/data";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";

interface SkillGroupProps {
  label: string;
  items: string[];
  delay?: number;
  accentClass?: string;
}

function SkillGroup({
  label,
  items,
  delay = 0,
  accentClass = "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
}: SkillGroupProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay }}
      className="p-6 rounded-xl bg-slate-900/60 border border-slate-800/80"
    >
      <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-500 mb-4">
        {label}
      </h3>
      <div className="flex flex-wrap gap-2">
        {items.map((skill) => (
          <motion.span
            key={skill}
            whileHover={{ scale: 1.06, y: -1 }}
            className={`px-3 py-1.5 text-xs font-medium rounded-full border ${accentClass} transition-colors cursor-default`}
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}

export function Skills() {
  return (
    <SectionWrapper id="skills">
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Technology I work with."
          subtitle="A broad toolkit from backend architecture to cloud deployment  built through years of production work."
        />

        <div className="grid md:grid-cols-2 gap-4">
          <SkillGroup
            label="Frontend"
            items={skills.frontend}
            delay={0}
            accentClass="bg-indigo-500/10 text-indigo-300 border-indigo-500/20"
          />
          <SkillGroup
            label="Backend"
            items={skills.backend}
            delay={0.08}
            accentClass="bg-violet-500/10 text-violet-300 border-violet-500/20"
          />
          <SkillGroup
            label="Databases & ORMs"
            items={[...skills.databases, ...skills.orms]}
            delay={0.16}
            accentClass="bg-cyan-500/10 text-cyan-300 border-cyan-500/20"
          />
          <SkillGroup
            label="DevOps & Tools"
            items={[...skills.devops, ...skills.auth, ...skills.tools]}
            delay={0.24}
            accentClass="bg-emerald-500/10 text-emerald-300 border-emerald-500/20"
          />
        </div>
      </div>
    </SectionWrapper>
  );
}
