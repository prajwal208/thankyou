"use client";

import { LazyMotion, MotionConfig, domAnimation, m, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const silk = [0.22, 1, 0.36, 1] as const;
const viewport = { once: true, margin: "0px 0px -12% 0px" } as const;

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}

/** Fades in and slides up the first time it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 34,
  className,
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={{ duration: 1.1, delay, ease: silk }}
    >
      {children}
    </m.div>
  );
}

/** A heading whose words rise into place one after another. */
export function RevealHeading({ text, className }: { text: string; className?: string }) {
  return (
    <m.h2
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={viewport}
      transition={{ staggerChildren: 0.075 }}
    >
      {text.split(" ").map((word, i) => (
        <span key={i}>
          {i > 0 && " "}
          <span className="-mb-[0.22em] inline-block overflow-clip pb-[0.22em] pt-[0.06em] align-top [overflow-clip-margin:0.08em]">
            <m.span
              className="inline-block"
              variants={{ hidden: { y: "120%", rotate: 3 }, shown: { y: 0, rotate: 0 } }}
              transition={{ duration: 1.1, ease: silk }}
            >
              {word}
            </m.span>
          </span>
        </span>
      ))}
    </m.h2>
  );
}

/** Moves its (slightly oversized) contents against the scroll. The parent must clip it. */
export function Parallax({
  children,
  amount = 6,
  className,
}: {
  children: React.ReactNode;
  /** Travel in percent of the element's own height, each way. */
  amount?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${amount}%`, `${amount}%`]);
  return (
    <div ref={ref} className={className}>
      <m.div className="relative size-full" style={{ y, scale: 1 + amount / 45 }}>
        {children}
      </m.div>
    </div>
  );
}

/** Palace doors that cover their section, then part once it scrolls into view. */
export function PalaceDoors({ children }: { children: React.ReactNode }) {
  const swing = { duration: 1.35, ease: [0.7, 0, 0.2, 1] } as const;
  return (
    <m.div
      className="palace-doors pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
      initial="closed"
      whileInView="open"
      viewport={{ once: true, margin: "0px 0px -45% 0px" }}
    >
      {(["left", "right"] as const).map((side) => (
        <m.div
          key={side}
          className={`door door-${side}`}
          variants={{ closed: { x: "0%" }, open: { x: side === "left" ? "-101%" : "101%" } }}
          transition={swing}
        >
          {/* Each door carries half of the ornament, centred on the seam. */}
          <div className={`absolute top-[min(38svh,24rem)] z-10 -translate-y-1/2 ${side === "left" ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"}`}>
            {children}
          </div>
        </m.div>
      ))}
    </m.div>
  );
}

/** Opens like a flower as the section scrolls through the screen. */
export function Bloom({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.55, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-50, 0]);
  return (
    <div ref={ref} className={className}>
      <m.div className="size-full" style={{ scale, rotate }}>
        {children}
      </m.div>
    </div>
  );
}
