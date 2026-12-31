"use client";

import { useEffect, useState } from "react";
import { useSeen } from "./useSeen";

const DURATION_MS = 1400;

/** Counts up to a figure such as "200+". The server HTML holds the final value. */
export default function CountUp({ value }) {
  const [ref, status] = useSeen(0.4);
  const [shown, setShown] = useState(value);

  useEffect(() => {
    if (status !== "seen") return;
    const target = parseInt(value, 10);
    const suffix = value.replace(/^\d+/, "");
    let frame = 0;
    let start;

    const tick = (now) => {
      start ??= now;
      const progress = Math.min((now - start) / DURATION_MS, 1);
      const eased = 1 - (1 - progress) ** 3;
      setShown(`${Math.round(target * eased)}${suffix}`);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [status, value]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}
