"use client";

// This client component owns all ssr:false dynamic imports.
// Server Components cannot use ssr:false — it must live here.
import dynamic from "next/dynamic";

const CursorEffect = dynamic(
  () => import("./CursorEffect").then((m) => m.CursorEffect),
  { ssr: false }
);

const FloatingParticles = dynamic(
  () => import("./FloatingParticles").then((m) => m.FloatingParticles),
  { ssr: false }
);

const Chatbot = dynamic(
  () => import("./Chatbot").then((m) => m.Chatbot),
  { ssr: false }
);

export function ClientEffects() {
  return (
    <>
      <CursorEffect />
      <FloatingParticles count={55} />
      <Chatbot />
    </>
  );
}
