"use client";

import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";

type Direction = "up" | "down" | "left" | "right" | "zoom" | "fade";

type Props = {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  threshold?: number;
  rootMargin?: string;
  className?: string;
  style?: CSSProperties;
};

/**
 * Reveals its children when they enter the viewport.
 *
 * Direction controls the enter axis. Delay (ms) staggers reveals within
 * a section. Automatically becomes a no-op when the user prefers reduced
 * motion — children render visible from the start.
 */
export function ScrollReveal({
  children,
  direction = "up",
  delay = 0,
  threshold = 0.15,
  rootMargin = "0px 0px -8% 0px",
  className,
  style,
}: Props) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const prefers =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    setPrefersReduced(prefers);
    if (prefers) {
      setVisible(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold, rootMargin },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  const mergedStyle: CSSProperties = {
    ...style,
    ...(prefersReduced ? {} : { ["--reveal-delay" as string]: `${delay}ms` }),
  };

  return (
    <div
      ref={ref}
      data-direction={direction}
      className={`reveal ${visible ? "is-visible" : ""} ${className ?? ""}`.trim()}
      style={mergedStyle}
    >
      {children}
    </div>
  );
}
