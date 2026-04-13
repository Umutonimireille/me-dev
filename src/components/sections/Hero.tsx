"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { ArrowDown, Mail, Download, Eye, ExternalLink, Briefcase, FolderOpen, Building2 } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import Link from "next/link";
import { personal, experience, projects } from "@/lib/data";
import { Button } from "@/components/ui/Button";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useMousePosition } from "@/hooks/useMousePosition";

const HeroScene = dynamic(
  () => import("@/components/three/HeroScene").then((m) => ({ default: m.HeroScene })),
  { ssr: false }
);

function TypewriterText({ texts }: { texts: string[] }) {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) {
      setDisplayed(texts[0]);
      return;
    }
    const current = texts[index];
    const speed = deleting ? 38 : 65;
    const timeout = setTimeout(() => {
      if (!deleting && displayed === current) {
        setTimeout(() => setDeleting(true), 2000);
        return;
      }
      if (deleting && displayed === "") {
        setDeleting(false);
        setIndex((i) => (i + 1) % texts.length);
        return;
      }
      setDisplayed((d) =>
        deleting ? d.slice(0, -1) : current.slice(0, d.length + 1)
      );
    }, speed);
    return () => clearTimeout(timeout);
  }, [displayed, deleting, index, texts, reducedMotion]);

  return (
    <span className="gradient-text-accent">
      {displayed}
      <span className="animate-pulse text-indigo-400">|</span>
    </span>
  );
}

const easing = [0.22, 1, 0.36, 1] as [number, number, number, number];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: easing } },
};

const stats = [
  { icon: Briefcase, label: "Years exp", value: "4+" },
  { icon: FolderOpen, label: "Projects", value: `${projects.length}+` },
  { icon: Building2, label: "Companies", value: `${experience.length}` },
];

export function Hero() {
  const reducedMotion = useReducedMotion();
  const mouse = useMousePosition();

  return (
    <section
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background glow orbs */}
      <div aria-hidden className="absolute inset-0 z-0 pointer-events-none">
        <div
          className="absolute"
          style={{
            top: "-10%", left: "50%", transform: "translateX(-50%)",
            width: "70vw", height: "60vh",
            background: "radial-gradient(ellipse at center, rgba(99,102,241,0.14) 0%, rgba(99,102,241,0.04) 50%, transparent 70%)",
            animation: "orbFloat 10s ease-in-out infinite",
          }}
        />
        <div
          className="absolute"
          style={{
            bottom: "5%", left: "-5%",
            width: "45vw", height: "40vh",
            background: "radial-gradient(ellipse at center, rgba(34,211,238,0.07) 0%, transparent 65%)",
            animation: "orbFloat 14s ease-in-out 2s infinite",
          }}
        />
        <div
          className="absolute"
          style={{
            top: "20%", right: "-5%",
            width: "50vw", height: "55vh",
            background: "radial-gradient(ellipse at center, rgba(139,92,246,0.07) 0%, transparent 65%)",
            animation: "orbFloat 12s ease-in-out 4s infinite",
          }}
        />
      </div>

      {/* Bottom gradient fade */}
      <div
        aria-hidden
        className="absolute bottom-0 left-0 right-0 h-40 z-[1] pointer-events-none"
        style={{ background: "linear-gradient(to top, #030712, transparent)" }}
      />

      {/* Main grid */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-[55%_45%] gap-4 items-center pt-24 pb-12">

        {/* Left — text content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start text-left"
        >
          {/* Status badge */}
          <motion.div variants={itemVariants} className="mb-7">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide bg-indigo-500/10 border border-indigo-500/25 text-indigo-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Available for new opportunities
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-slate-100 leading-[0.95] mb-5"
            style={{ fontFamily: "var(--font-display, var(--font-sans))" }}
          >
            {personal.name.split(" ")[0]}{" "}
            <br />
            <span className="gradient-text">{personal.name.split(" ").slice(1).join(" ")}</span>
          </motion.h1>

          {/* Animated role */}
          <motion.div
            variants={itemVariants}
            className="text-xl md:text-2xl font-medium text-slate-400 mb-5 h-9 flex items-center"
          >
            <TypewriterText
              texts={[
                "Full-Stack Engineer",
                "Backend Architect",
                "NestJS Developer",
                "Spring Boot Expert",
                "React Developer",
              ]}
            />
          </motion.div>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="text-xs md:text-sm font-medium tracking-[0.18em] uppercase text-indigo-400/70 mb-6"
          >
            {personal.tagline}
          </motion.p>

          {/* Intro */}
          <motion.p
            variants={itemVariants}
            className="max-w-xl text-base text-slate-400 leading-relaxed mb-8"
          >
            {personal.intro}
          </motion.p>

          {/* Stats row */}
          <motion.div variants={itemVariants} className="flex items-center gap-8 mb-10">
            {/* {stats.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex flex-col items-start">
                <span className="text-2xl font-bold gradient-text-accent leading-none">{value}</span>
                <span className="text-xs text-slate-500 mt-1 flex items-center gap-1.5">
                  <Icon size={11} />
                  {label}
                </span>
              </div>
            ))} */}
          </motion.div>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap gap-3 mb-8"
          >
            <Button href="#projects" variant="primary" size="lg" icon={<ExternalLink size={15} />}>
              View Projects
            </Button>
            <Button href="#contact" variant="secondary" size="lg" icon={<Mail size={15} />}>
              Contact Me
            </Button>
          </motion.div>

          {/* Resume buttons */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-10">
            <a
              href={personal.resumeUrl}
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-slate-800/80 border border-slate-700 text-slate-300 hover:text-white hover:border-indigo-500/50 hover:bg-slate-800 transition-all duration-200"
            >
              <Download size={14} />
              Download CV
            </a>
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-transparent border border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700 transition-all duration-200"
            >
              <Eye size={14} />
              Preview
            </a>
          </motion.div>

          {/* Social links */}
          <motion.div variants={itemVariants} className="flex items-center gap-6">
            <Link
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors text-sm"
            >
              <GithubIcon size={16} />
              <span>GitHub</span>
            </Link>
            <span className="w-px h-4 bg-slate-800" />
            <Link
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors text-sm"
            >
              <LinkedinIcon size={16} />
              <span>LinkedIn</span>
            </Link>
            <span className="w-px h-4 bg-slate-800" />
            <Link
              href={`mailto:${personal.email}`}
              className="flex items-center gap-2 text-slate-500 hover:text-indigo-400 transition-colors text-sm"
            >
              <Mail size={16} />
              <span>Email</span>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right — 3D scene (desktop only) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="hidden lg:block relative h-[580px]"
        >
          <HeroScene
            mouseX={mouse.normalizedX}
            mouseY={mouse.normalizedY}
            reducedMotion={reducedMotion}
          />
          {/* Subtle vignette edges */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 60%, #030712 100%)",
            }}
          />
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="relative z-10 flex flex-col items-center gap-2 text-slate-600 pb-10"
      >
        <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={15} />
        </motion.div>
      </motion.div>

      <style>{`
        @keyframes orbFloat {
          0%, 100% { transform: translateX(-50%) translate(0, 0) scale(1); }
          33%       { transform: translateX(-50%) translate(14px, -20px) scale(1.04); }
          66%       { transform: translateX(-50%) translate(-10px, 12px) scale(0.97); }
        }
      `}</style>
    </section>
  );
}
