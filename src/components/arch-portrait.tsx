import type { PhotoSlot } from "@/content";
import { ARCH, archPath } from "@/lib/arch";
import { Parallax } from "./motion";
import { Photo } from "./photo";

/** The couple's portrait inside a gold-traced, scalloped palace arch. */
export function ArchPortrait({ slot, sizes, preload }: { slot: PhotoSlot; sizes: string; preload?: boolean }) {
  const path = archPath();
  return (
    <div className="relative aspect-[3/4] w-full">
      <svg
        viewBox={`0 0 ${ARCH.width} ${ARCH.height}`}
        className="absolute -inset-[4.5%] size-[109%] overflow-visible drop-shadow-[0_24px_38px_rgba(67,9,26,0.26)]"
        aria-hidden="true"
      >
        <path d={path} fill="#fffaf0" />
        <path d={path} pathLength={1} className="arch-trace" fill="none" stroke="url(#gold)" strokeWidth="2.6" />
      </svg>
      <div className="absolute inset-0 overflow-hidden [clip-path:url(#arch)]">
        <Parallax className="size-full" amount={4}>
          <Photo slot={slot} sizes={sizes} preload={preload} fill />
        </Parallax>
      </div>
      <svg viewBox={`0 0 ${ARCH.width} ${ARCH.height}`} className="absolute inset-0 size-full overflow-visible" aria-hidden="true">
        <path d={path} fill="none" stroke="url(#gold)" strokeWidth="1.4" />
      </svg>
    </div>
  );
}
