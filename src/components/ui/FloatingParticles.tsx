"use client";

import { useMemo } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Small dots dispersed all over the page — CSS-animated, no canvas needed.
// They gently float and pulse, giving subtle life to the background.
interface Dot {
  id: number;
  top: string;
  left: string;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
  color: string;
}

const COLORS = [
  "rgba(99,102,241,0.35)",   // indigo
  "rgba(129,140,248,0.25)",  // indigo-light
  "rgba(34,211,238,0.2)",    // cyan
  "rgba(167,139,250,0.2)",   // violet
];

export function FloatingParticles({ count = 55 }: { count?: number }) {
  const reducedMotion = useReducedMotion();

  const dots: Dot[] = useMemo(() => {
    // Deterministic seed-based positions so SSR and client match
    const result: Dot[] = [];
    for (let i = 0; i < count; i++) {
      // Pseudo-random but deterministic from index
      const r = (n: number) => ((Math.sin(i * 127.1 + n * 311.7) * 43758.5) % 1 + 1) % 1;
      result.push({
        id: i,
        top: `${(r(1) * 95).toFixed(2)}%`,
        left: `${(r(2) * 98).toFixed(2)}%`,
        size: 2 + r(3) * 2.5,        // 2–4.5px
        opacity: 0.15 + r(4) * 0.45,  // 0.15–0.6
        duration: 6 + r(5) * 10,      // 6–16s animation cycle
        delay: -(r(6) * 12),          // stagger start within cycle
        color: COLORS[Math.floor(r(7) * COLORS.length)],
      });
    }
    return result;
  }, [count]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden"
      style={{ isolation: "isolate" }}
    >
      {dots.map((dot) => (
        <span
          key={dot.id}
          style={{
            position: "absolute",
            top: dot.top,
            left: dot.left,
            width: dot.size,
            height: dot.size,
            borderRadius: "50%",
            background: dot.color,
            opacity: dot.opacity,
            animation: `particleFloat ${dot.duration}s ease-in-out ${dot.delay}s infinite`,
          }}
        />
      ))}

      <style>{`
        @keyframes particleFloat {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25%       { transform: translate(6px, -10px) scale(1.15); }
          50%       { transform: translate(-5px, 8px) scale(0.88); }
          75%       { transform: translate(9px, 3px) scale(1.08); }
        }
      `}</style>
    </div>
  );
}
