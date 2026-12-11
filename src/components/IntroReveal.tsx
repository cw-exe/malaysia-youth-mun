"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

/**
 * Ceremonial intro overlay.
 *
 * A small gold glint appears, the emblem blooms outward with a soft
 * concentric ring, then the entire overlay fades to reveal the site.
 * Total duration ~1.6s. Dismisses on prefers-reduced-motion.
 */
export function IntroReveal() {
  const [phase, setPhase] = useState<"active" | "fading" | "done">("active");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setPhase("done");
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";
    const fadeAt = window.setTimeout(() => setPhase("fading"), 1250);
    const doneAt = window.setTimeout(() => {
      setPhase("done");
      document.body.style.overflow = "";
    }, 1850);

    return () => {
      window.clearTimeout(fadeAt);
      window.clearTimeout(doneAt);
      document.body.style.overflow = "";
    };
  }, []);

  if (phase === "done") return null;

  return (
    <div
      aria-hidden
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-diplomatic-navy transition-opacity duration-[700ms] ease-out ${
        phase === "fading" ? "opacity-0" : "opacity-100"
      }`}
    >
      {/* Concentric gold rings blooming outward */}
      <span className="intro-ring intro-ring-1" />
      <span className="intro-ring intro-ring-2" />
      <span className="intro-ring intro-ring-3" />

      <div className="intro-emblem relative flex items-center justify-center">
        <Image
          src="/logo/emblem.png"
          alt=""
          width={220}
          height={220}
          priority
          className="h-auto w-[160px] md:w-[220px]"
          sizes="220px"
        />
      </div>

      {/* Subtle wordmark reveal below */}
      <span
        className="intro-wordmark absolute bottom-[42%] translate-y-[180px] font-display text-royal-gold md:translate-y-[260px]"
        style={{ letterSpacing: "0.44em", fontSize: "clamp(0.75rem, 1.4vw, 1rem)" }}
      >
        MYMUN
      </span>
    </div>
  );
}
