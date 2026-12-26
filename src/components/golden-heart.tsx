"use client";

import { useEffect, useRef } from "react";

const COUNT = 520;
const TAU = Math.PI * 2;

/** Gold sparks that gather into a gently beating heart when scrolled into view. */
export function GoldenHeart({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const SIZE = 480;
    const ratio = Math.min(devicePixelRatio, 2);
    canvas.width = canvas.height = SIZE * ratio;
    ctx.scale(ratio, ratio);

    const sparks = Array.from({ length: COUNT }, () => {
      const t = Math.random() * TAU;
      // Mostly on the outline, thinning out just inside and outside it.
      const spread = 1 + (Math.random() + Math.random() - 1) * 0.13;
      const angle = Math.random() * TAU;
      const far = 120 + Math.random() * 130;
      return {
        x: 16 * Math.sin(t) ** 3 * 12.4 * spread,
        y: -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 12.4 * spread,
        fromX: Math.cos(angle) * far,
        fromY: Math.sin(angle) * far,
        size: 0.6 + Math.random() ** 3 * 2.6,
        phase: Math.random() * TAU,
        delay: Math.random() * 0.9,
        light: Math.random() > 0.55,
      };
    });

    const paint = (seconds: number) => {
      ctx.clearRect(0, 0, SIZE, SIZE);
      const settled = Math.max(0, seconds - 2.6);
      const beat = 1 + 0.022 * Math.sin(settled * 2.2) * Math.min(1, settled);
      for (const s of sparks) {
        const p = Math.min(1, Math.max(0, (seconds - s.delay) / 2));
        const eased = 1 - (1 - p) ** 4;
        const x = SIZE / 2 + (s.fromX + (s.x - s.fromX) * eased) * beat;
        const y = SIZE / 2 - 14 + (s.fromY + (s.y - s.fromY) * eased) * beat;
        ctx.globalAlpha = p * (0.35 + 0.65 * Math.abs(Math.sin(seconds * 0.9 + s.phase)));
        ctx.fillStyle = s.light ? "#ffeec2" : "#dda94c";
        ctx.beginPath();
        ctx.arc(x, y, s.size, 0, TAU);
        ctx.fill();
      }
    };

    if (still) {
      paint(30);
      return;
    }

    let frame = 0;
    let elapsed = 0;
    let last = 0;
    const loop = (now: number) => {
      elapsed += Math.min(now - last, 50) / 1000;
      last = now;
      paint(elapsed);
      frame = requestAnimationFrame(loop);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame);
        if (!entry.isIntersecting) return;
        last = performance.now();
        frame = requestAnimationFrame(loop);
      },
      { threshold: 0.3 },
    );
    observer.observe(canvas);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
