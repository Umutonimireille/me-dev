"use client";

import dynamic from "next/dynamic";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { LucideProps, CheckCircle2, Code2, Server, Layers } from "lucide-react";
import { about } from "@/lib/data";
import { SectionWrapper, SectionHeading } from "@/components/ui/SectionWrapper";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const AboutScene = dynamic(
  () => import("@/components/three/AboutScene").then((m) => ({ default: m.AboutScene })),
  { ssr: false }
);

const focusIcons = [Code2, Server, Layers, CheckCircle2];

export function About() {
  const reducedMotion = useReducedMotion();

  return (
    <SectionWrapper id="about">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <SectionHeading
              eyebrow="About"
              title="Building what matters, end-to-end."
              subtitle={about.summary}
            />
            <p className="text-slate-400 leading-relaxed mb-8">{about.approach}</p>
            <div className="flex flex-wrap gap-3">
              {["Backend Systems", "Secure APIs", "Full-Stack Products", "Scalable Architecture"].map(
                (tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 text-xs font-semibold tracking-wide rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300"
                  >
                    {tag}
                  </span>
                )
              )}
            </div>
          </div>

          {/* Right — 3D scene + focus cards */}
          <div className="space-y-5">
            {/* 3D torus knot visualization */}
            <div className="relative h-56 rounded-2xl overflow-hidden border border-slate-800/60 bg-slate-950/40">
              <AboutScene reducedMotion={reducedMotion} />
              {/* Label overlay */}
              <div className="absolute bottom-3 left-4 flex items-center gap-2 pointer-events-none">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                <span className="text-[11px] text-slate-500 tracking-wider uppercase font-medium">
                  Full-Stack Depth
                </span>
              </div>
              {/* Edge fade */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse 85% 85% at 50% 50%, transparent 55%, #030712 100%)",
                }}
              />
            </div>

            {/* Focus cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {about.focus.map((item, i) => {
                const Icon = focusIcons[i % focusIcons.length];
                return <FocusCard key={i} icon={Icon} text={item} delay={i * 0.08} />;
              })}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

function FocusCard({
  icon: Icon,
  text,
  delay,
}: {
  icon: React.ForwardRefExoticComponent<LucideProps>;
  text: string;
  delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as [number, number, number, number], delay }}
      className="group p-4 rounded-xl bg-slate-900/60 border border-slate-800/80 card-hover"
    >
      <div className="w-9 h-9 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-3 group-hover:bg-indigo-500/20 transition-colors">
        <Icon size={16} className="text-indigo-400" />
      </div>
      <p className="text-sm text-slate-300 leading-relaxed">{text}</p>
    </motion.div>
  );
}
