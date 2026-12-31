"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Tells when an element first scrolls into view.
 * "idle"    server HTML, no JavaScript or reduced motion: show the finished state
 * "waiting" below the fold, not seen yet
 * "seen"    has entered the screen (stays that way)
 */
export function useSeen(threshold = 0.2) {
  const ref = useRef(null);
  const [status, setStatus] = useState("idle");

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setStatus(entry.isIntersecting ? "seen" : "waiting");
        if (entry.isIntersecting) observer.disconnect();
      },
      { threshold }
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [threshold]);

  return [ref, status];
}
