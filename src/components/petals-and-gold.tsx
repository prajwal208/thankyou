"use client";

import { useEffect, useRef } from "react";

type Mote = { x: number; y: number; depth: number; size: number; phase: number; petal: boolean; tone: string };

const PETAL_TONES = ["#e7a7a0", "#f0c4bb", "#a3283f", "#e2a13c"];

/**
 * Drifting petals and gold dust for the whole page, on one canvas.
 * It sits above section backgrounds and below their content, so text stays clear.
 */
export function PetalsAndGold() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let width = 0;
    let height = 0;
    let motes: Mote[] = [];
    let frame = 0;
    let last = 0;
    let scroll = window.scrollY;

    // A soft gold speck, drawn once and stamped for every particle.
    const glow = document.createElement("canvas");
    glow.width = glow.height = 32;
    const g = glow.getContext("2d")!;
    const gradient = g.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, "rgba(255,240,200,1)");
    gradient.addColorStop(0.22, "rgba(222,170,72,0.9)");
    gradient.addColorStop(1, "rgba(222,170,72,0)");
    g.fillStyle = gradient;
    g.fillRect(0, 0, 32, 32);

    const resize = () => {
      // Phone browsers resize constantly as the address bar hides; keep the scene then.
      const widthChanged = width !== window.innerWidth;
      const ratio = Math.min(devicePixelRatio, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (!widthChanged) return;
      const petals = Math.round(Math.min(18, 7 + width / 130));
      const dust = Math.round(Math.min(64, 24 + width / 32));
      motes = Array.from({ length: petals + dust }, (_, i) => {
        const petal = i < petals;
        const depth = 0.35 + Math.random() * 0.65;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          depth,
          size: petal ? 6 + depth * 7 : 2.5 + Math.random() * 6,
          phase: Math.random() * Math.PI * 2,
          petal,
          tone: PETAL_TONES[i % PETAL_TONES.length],
        };
      });
    };

    const draw = (now: number) => {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const scrolled = window.scrollY - scroll;
      scroll = window.scrollY;
      ctx.clearRect(0, 0, width, height);

      for (const p of motes) {
        const t = now / 1000 + p.phase * 3;
        p.y += (p.petal ? 26 : -9) * p.depth * dt - scrolled * p.depth * 0.18;
        p.x += Math.sin(t * 0.6) * (p.petal ? 16 : 6) * dt;
        const span = height + 60;
        p.y = ((((p.y + 30) % span) + span) % span) - 30;

        if (p.petal) {
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(t * 0.5);
          ctx.scale(1, 0.45 + 0.55 * Math.abs(Math.sin(t * 0.8)));
          ctx.globalAlpha = 0.35 + p.depth * 0.45;
          ctx.fillStyle = p.tone;
          ctx.beginPath();
          ctx.moveTo(0, p.size);
          ctx.bezierCurveTo(-p.size, p.size * 0.3, -p.size * 0.7, -p.size, 0, -p.size * 0.75);
          ctx.bezierCurveTo(p.size * 0.7, -p.size, p.size, p.size * 0.3, 0, p.size);
          ctx.fill();
          ctx.restore();
        } else {
          ctx.globalAlpha = 0.25 + 0.65 * Math.abs(Math.sin(t * 0.7));
          ctx.drawImage(glow, p.x - p.size, p.y - p.size, p.size * 2, p.size * 2);
        }
      }
      ctx.globalAlpha = 1;
      frame = requestAnimationFrame(draw);
    };

    const onVisibility = () => {
      cancelAnimationFrame(frame);
      if (!document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    };

    resize();
    onVisibility();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none fixed inset-0 z-[5] size-full" />;
}
