"use client";

import { ArrowUp, Music } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { wedding } from "@/content";
import { createHarp } from "@/lib/harp";

type Player = { play: () => Promise<void>; pause: () => void; close: () => void };

function createTrack(src: string): Player {
  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = 0.5;
  return { play: () => audio.play(), pause: () => audio.pause(), close: () => audio.pause() };
}

/** Music on/off (never starts by itself) and a way back to the top. */
export function FloatingControls() {
  const player = useRef<Player | null>(null);
  const [playing, setPlaying] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      player.current?.close();
      player.current = null;
    };
  }, []);

  const toggleMusic = async () => {
    if (playing) {
      player.current?.pause();
      setPlaying(false);
      return;
    }
    try {
      player.current ??= wedding.musicFile ? createTrack(wedding.musicFile) : createHarp();
      await player.current.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 flex flex-col gap-4 md:bottom-7 md:right-7">
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0 })}
        aria-label="Back to top"
        title="Back to top"
        className={`round-button ${scrolled ? "" : "pointer-events-none invisible translate-y-3 opacity-0"}`}
      >
        <ArrowUp size={19} strokeWidth={1.6} aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={toggleMusic}
        aria-pressed={playing}
        aria-label="Background music"
        title={playing ? "Pause music" : "Play music"}
        className="round-button"
      >
        {playing ? (
          <span className="equalizer flex h-4 items-end gap-[3px]" aria-hidden="true">
            <i className="h-full w-[3px] bg-champagne" />
            <i className="h-full w-[3px] bg-champagne" />
            <i className="h-full w-[3px] bg-champagne" />
          </span>
        ) : (
          <Music size={19} strokeWidth={1.6} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
