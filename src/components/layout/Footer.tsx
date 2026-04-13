"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import { personal } from "@/lib/data";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800/60 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <p className="text-sm text-slate-500">
          © {year} {personal.name}. Built with Next.js & Three.js.
        </p>

        <div className="flex items-center gap-4">
          <Link
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-500 hover:text-indigo-400 transition-colors"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </Link>
          <Link
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 text-slate-500 hover:text-indigo-400 transition-colors"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </Link>
          <Link
            href={`mailto:${personal.email}`}
            className="p-2 text-slate-500 hover:text-indigo-400 transition-colors"
            aria-label="Email"
          >
            <Mail size={18} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
