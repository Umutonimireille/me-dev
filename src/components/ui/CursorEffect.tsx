"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// Two-part custom cursor: instant dot + lerp-lagging ring.
// Hides both when hovering clickable elements.
export function CursorEffect() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    // Hide on touch devices
    if (window.matchMedia("(hover: none)").matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let lerpX = 0;
    let lerpY = 0;
    let rafId: number;

    const onMouseEnter = () => setVisible(true);
    const onMouseLeave = () => setVisible(false);

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      // Snap dot to cursor immediately
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }

      // Detect hover over interactive elements
      let el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      let hovering = false;
      while (el) {
        const style = window.getComputedStyle(el);
        if (
          style.cursor === "pointer" ||
          el.tagName === "A" ||
          el.tagName === "BUTTON" ||
          el.getAttribute("role") === "button"
        ) {
          hovering = true;
          break;
        }
        el = el.parentElement;
      }
      setIsHovering(hovering);
    };

    const animLoop = () => {
      // Lerp ring follows cursor with lag
      lerpX += (mouseX - lerpX) * 0.12;
      lerpY += (mouseY - lerpY) * 0.12;
      const rotate = (lerpX * 0.3 + lerpY * 0.3) % 360;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${lerpX - 14}px, ${lerpY - 14}px, 0) rotate(${rotate}deg)`;
      }
      rafId = requestAnimationFrame(animLoop);
    };

    document.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseenter", onMouseEnter);
    document.addEventListener("mouseleave", onMouseLeave);
    rafId = requestAnimationFrame(animLoop);

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseenter", onMouseEnter);
      document.removeEventListener("mouseleave", onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  const hidden = isHovering || !visible;

  return (
    <>
      {/* Small dot — snaps to cursor */}
      <div
        ref={dotRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-150"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: "#818cf8",
          opacity: hidden ? 0 : 0.9,
          mixBlendMode: "screen",
        }}
      />

      {/* Larger rounded square — lags behind */}
      <div
        ref={ringRef}
        aria-hidden
        className="pointer-events-none fixed top-0 left-0 z-[9999] transition-opacity duration-150"
        style={{
          width: 28,
          height: 28,
          borderRadius: 6,
          border: "1.5px solid rgba(129, 140, 248, 0.55)",
          background: "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
          backdropFilter: "blur(2px)",
          opacity: hidden ? 0 : 1,
        }}
      />
    </>
  );
}
