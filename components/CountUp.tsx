"use client";

import { useEffect, useRef, useState } from "react";

// Huonyesha maandishi; kama yana namba (mf. "7 Sectors", "2026"),
// namba inahesabu kwenda juu pale inapoonekana kwenye skrini.
export default function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const match = value.match(/\d+/);
  const target = match ? parseInt(match[0], 10) : null;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    if (target === null || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Mwaka (mf. 2026) uanzie karibu, si kutoka 0
    const from = target > 1000 ? target - 26 : 0;
    const el = ref.current;
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - p, 4);
          setN(Math.round(from + (target - from) * eased));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setN(from);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  if (target === null || !match) return <span>{value}</span>;
  const shown = n === null ? value : value.replace(match[0], String(n));
  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}
