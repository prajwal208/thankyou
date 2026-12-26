"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { AnimatePresence, m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { gallery } from "@/content";
import { Reveal } from "./motion";
import { Photo, getPhoto } from "./photo";

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <>
      <ul className="columns-2 gap-3 sm:gap-5 lg:columns-3 lg:gap-7">
        {gallery.map((item, i) => (
          <li key={item.photo} className="mb-3 break-inside-avoid sm:mb-5 lg:mb-7">
            <Reveal delay={(i % 3) * 0.1}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open photo: ${item.alt}`}
                className="group relative block w-full overflow-hidden rounded-2xl shadow-[0_16px_34px_-14px_rgba(67,9,26,0.4)] lg:rounded-3xl"
              >
                <Photo
                  slot={item}
                  sizes="(min-width: 1280px) 400px, (min-width: 1024px) 31vw, 47vw"
                  className="transition-transform duration-[1400ms] ease-silk group-hover:scale-[1.08] group-focus-visible:scale-[1.08]"
                />
                <span className="absolute inset-0 bg-linear-to-t from-wine/75 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span className="absolute inset-2.5 scale-105 rounded-[0.6rem] border border-champagne/80 opacity-0 transition duration-700 ease-silk group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100 lg:inset-3.5 lg:rounded-xl" />
                <span className="absolute inset-x-7 bottom-6 hidden translate-y-3 text-left font-display text-xl italic leading-tight text-ivory opacity-0 transition duration-700 ease-silk group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 md:block">
                  {item.caption}
                </span>
              </button>
            </Reveal>
          </li>
        ))}
      </ul>
      {open !== null && <Lightbox index={open} onChange={setOpen} onClose={() => setOpen(null)} />}
    </>
  );
}

/** Built on <dialog>, which handles focus trapping, Escape and restoring focus. */
function Lightbox({ index, onChange, onClose }: { index: number; onChange: (i: number) => void; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const [direction, setDirection] = useState(0);
  const item = gallery[index];
  const { width, height } = getPhoto(item.photo);

  const go = (by: number) => {
    setDirection(by);
    onChange((index + by + gallery.length) % gallery.length);
  };

  useEffect(() => {
    const el = dialog.current;
    el?.showModal();
    return () => el?.close();
  }, []);

  const arrow =
    "absolute z-10 grid size-12 place-items-center rounded-full border border-champagne/50 bg-wine/70 text-champagne transition-colors hover:bg-maroon max-md:bottom-5 md:top-1/2 md:-translate-y-1/2";

  return (
    <dialog
      ref={dialog}
      className="lightbox text-ivory"
      aria-label="Wedding photographs"
      onClose={onClose}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const moved = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(moved) > 50) go(moved < 0 ? 1 : -1);
      }}
    >
      <div
        className="grid size-full place-items-center overflow-hidden"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <m.figure
            key={item.photo}
            custom={direction}
            variants={{
              enter: (d: number) => ({ opacity: 0, x: d * 70, scale: 0.97 }),
              center: { opacity: 1, x: 0, scale: 1 },
              leave: (d: number) => ({ opacity: 0, x: d * -70, scale: 0.97 }),
            }}
            initial="enter"
            animate="center"
            exit="leave"
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="max-md:-mt-14"
            style={{ width: `min(92vw, 1200px, calc((100dvh - 11rem) * ${(width / height).toFixed(4)}))` }}
          >
            <Photo
              slot={item}
              sizes="(min-width: 1300px) 1200px, 92vw"
              className="rounded-lg shadow-[0_0_0_1px_rgba(233,207,159,0.55),0_30px_80px_rgba(0,0,0,0.5)]"
            />
            <figcaption className="mt-4 text-center font-display text-xl italic text-champagne" aria-live="polite">
              {item.caption}
            </figcaption>
          </m.figure>
        </AnimatePresence>
      </div>
      <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className={`${arrow} left-5 md:left-7`}>
        <ChevronLeft strokeWidth={1.4} aria-hidden="true" />
      </button>
      <button type="button" onClick={() => go(1)} aria-label="Next photo" className={`${arrow} right-5 md:right-7`}>
        <ChevronRight strokeWidth={1.4} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute right-5 top-5 z-10 grid size-12 place-items-center rounded-full border border-champagne/50 bg-wine/70 text-champagne transition-colors hover:bg-maroon md:right-7 md:top-7"
      >
        <X strokeWidth={1.4} aria-hidden="true" />
      </button>
      <p className="absolute left-0 right-0 top-8 text-center tabular-nums text-champagne/80 max-md:bottom-8 max-md:top-auto">
        {index + 1} / {gallery.length}
      </p>
    </dialog>
  );
}
