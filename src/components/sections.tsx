import { ChevronDown } from "lucide-react";
import { closingPhoto, heroPhoto, messagePhoto, wedding } from "@/content";
import { ArchPortrait } from "./arch-portrait";
import { Gallery } from "./gallery";
import { GoldenHeart } from "./golden-heart";
import { Bloom, PalaceDoors, Parallax, Reveal, RevealHeading } from "./motion";
import { Bouquet, Flower, GarlandString, LoveSeal, Mandala, WeddingRings } from "./ornaments";
import { Photo } from "./photo";

const css = (vars: Record<string, string>) => vars as React.CSSProperties;

/*
 * Layering: section backgrounds are z-0, the petal canvas is z-5, content is z-10.
 * Sections must not create stacking contexts of their own, or petals would vanish.
 */

export function Opening() {
  const initial = (name: string) => name.match(/\p{L}/u)?.[0].toUpperCase() ?? "";
  return (
    <div className="opening pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <div className="door door-left" />
      <div className="door door-right" />
      <div className="monogram absolute inset-0 grid place-items-center text-champagne">
        <div className="relative grid size-52 place-items-center">
          <Mandala className="absolute -inset-10 size-auto opacity-35" />
          <p className="relative rounded-full bg-wine px-5 py-7 font-display text-5xl">
            {initial(wedding.groom)}
            <span className="mx-1.5 text-3xl italic text-gold">&amp;</span>
            {initial(wedding.bride)}
          </p>
        </div>
      </div>
    </div>
  );
}

/** Lengths trace a swag: long at the edges, short over the middle. */
const GARLANDS = [9, 7, 5, 4, 3, 2, 2, 3, 2, 2, 3, 4, 5, 7, 9];

export function Hero() {
  return (
    <section className="relative flex min-h-svh flex-col overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_72%_45%,#fdeecb_0%,transparent_52%),radial-gradient(ellipse_at_8%_92%,#f4cfc8_0%,transparent_50%),linear-gradient(#fdf4e4,#fdf7ec)]">
        <div className="glow absolute right-[-18%] top-[4%] aspect-square w-[95vw] rounded-full bg-[radial-gradient(circle,rgba(233,190,110,0.42),transparent_65%)] lg:right-[-6%] lg:w-[58vw]" />
        <div className="absolute left-1/2 top-[26svh] aspect-square w-[150vw] -translate-x-1/2 -translate-y-1/2 text-gold/35 sm:w-[105vw] lg:left-[74%] lg:top-1/2 lg:w-[72vw]">
          <Mandala className="spin size-full" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-44 bg-linear-to-t from-ivory to-transparent" />
      </div>

      <div className="pointer-events-none absolute inset-x-[-1rem] top-[-10px] z-10 flex justify-between" aria-hidden="true">
        {GARLANDS.map((blossoms, i) => (
          <GarlandString
            key={i}
            blossoms={blossoms}
            className={`sway w-[22px] shrink-0 self-start sm:w-[26px] lg:w-[clamp(26px,2.3vw,38px)] ${i % 2 ? "max-lg:hidden" : ""}`}
            style={css({ "--t": `${6 + (i % 4)}s`, "--d": `-${(i * 1.7) % 7}s` })}
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-[82rem] flex-1 items-center gap-x-16 gap-y-9 px-6 pb-16 pt-24 sm:px-10 lg:grid-cols-[1.12fr_0.88fr] lg:pb-14 lg:pt-28">
        <div className="arch-in relative mx-auto w-[min(56vw,29svh)] sm:w-[min(46vw,32svh)] lg:order-2 lg:w-[min(100%,57svh)]">
          <ArchPortrait slot={heroPhoto} sizes="(min-width: 1024px) 460px, 56vw" preload />
          <Bouquet className="drift absolute -bottom-[11%] -left-[27%] w-[68%] drop-shadow-[0_12px_14px_rgba(67,9,26,0.22)]" />
          <LoveSeal className="absolute -right-[17%] bottom-[16%] w-[34%]" />
        </div>

        <div className="text-center lg:text-left">
          <WeddingRings className="mb-5 hidden w-24 lg:block" />
          <h1 className="text-[clamp(2.7rem,1.3rem+6vw,6rem)] leading-[1.02] tracking-[-0.025em] text-maroon">
            <span className="line"><span>With Hearts</span></span>{" "}
            <span className="line"><span style={css({ "--d": "0.14s" })}>Full of <em>Gratitude</em></span></span>
          </h1>
          <p className="rise mt-6 font-display text-[clamp(1.25rem,1.05rem+0.9vw,1.9rem)] italic leading-snug text-[#8d3f45]" style={css({ "--d": "0.45s" })}>
            Thank You for Celebrating With Us!
          </p>
          <p className="rise mx-auto mt-4 max-w-[33rem] text-[1.0625rem] leading-relaxed sm:text-xl sm:leading-relaxed lg:mx-0" style={css({ "--d": "0.62s" })}>
            Our special day became even more beautiful because you were there. Your presence, love, blessings, and warm
            wishes made memories that we will cherish forever.
          </p>
        </div>
      </div>

      <a
        href="#message"
        aria-label="Scroll down to our message"
        className="rise absolute bottom-2 left-1/2 z-10 -ml-6 grid size-12 place-items-center rounded-full text-gold"
        style={css({ "--d": "1.3s" })}
      >
        <span className="bob"><ChevronDown strokeWidth={1.3} size={30} aria-hidden="true" /></span>
      </a>
    </section>
  );
}

export function Message() {
  return (
    <section id="message" className="relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-linear-to-b from-ivory via-ivory to-blush/70" />
      <PalaceDoors>
        <div className="relative grid size-72 place-items-center text-champagne md:size-96">
          <Mandala className="absolute inset-0 size-full opacity-50" />
          <Flower kind="lotus" className="relative h-20 w-28" />
        </div>
      </PalaceDoors>
      <div className="relative z-10 mx-auto grid max-w-[82rem] items-center gap-x-24 gap-y-20 px-6 py-24 sm:px-10 md:grid-cols-2 lg:py-40">
        <Reveal className="relative mx-auto w-full max-w-[30rem] pb-3 pl-3 md:mx-0">
          <div className="absolute -bottom-3 -left-0 right-7 top-9 border border-gold outline outline-gold/40 outline-offset-[-7px]" aria-hidden="true" />
          <div className="relative aspect-[4/5] overflow-hidden shadow-[0_30px_60px_-24px_rgba(67,9,26,0.5)]">
            <Parallax className="size-full" amount={6}>
              <Photo slot={messagePhoto} sizes="(min-width: 768px) 480px, 90vw" fill />
            </Parallax>
          </div>
          <Bouquet className="drift absolute -right-6 -top-14 w-44 rotate-[14deg] drop-shadow-[0_10px_12px_rgba(67,9,26,0.2)] sm:-right-14 sm:w-56" />
        </Reveal>

        <div>
          <RevealHeading text="Your Presence Made Our Day Special" className="section-title" />
          <Reveal delay={0.1}>
            <p className="mt-9 font-display text-[clamp(1.3rem,1.1rem+0.8vw,1.75rem)] italic leading-[1.5] text-maroon">
              Every smile, every blessing, every warm hug, and every moment shared with you made our wedding
              celebration unforgettable.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-7 max-w-[34rem]">
              We feel truly blessed to have people like you in our lives. Thank you for taking the time to celebrate
              this beautiful beginning with us.
            </p>
          </Reveal>
          <Reveal delay={0.26}>
            <p className="mt-5 max-w-[34rem]">Your love and support mean more than words can express.</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Memories() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-linear-to-b from-blush/70 via-cream to-cream" />
      <div className="relative z-10 mx-auto max-w-[82rem] px-4 pb-28 pt-8 sm:px-10 lg:pb-36 lg:pt-4">
        <RevealHeading
          text="Moments We Will Treasure Forever"
          className="section-title mx-auto mb-14 max-w-[15em] px-2 text-center lg:mb-20"
        />
        <Gallery />
      </div>
    </section>
  );
}

const THANKS = [
  { to: "To Our Family", text: "Thank you for your endless love, support, and blessings.", flower: "lotus", thread: "h-24 lg:h-32" },
  { to: "To Our Friends", text: "Thank you for the laughter, celebrations, and unforgettable memories.", flower: "marigold", thread: "h-24 lg:h-52" },
  { to: "To Everyone", text: "Thank you for being part of our journey and making our day extraordinary.", flower: "peony", thread: "h-24 lg:h-40" },
] as const;

/** Three keepsake tags hanging from flower-strung threads. */
export function SpecialThanks() {
  return (
    <section className="relative overflow-hidden" aria-label="A special thank you">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_0%,#7f2036_0%,transparent_60%),linear-gradient(#5a0f22,#43091a)]" />
      <div className="scallops z-0" style={css({ "--scallop": "var(--color-cream)" })} />
      <div className="relative z-10 mx-auto grid max-w-[76rem] gap-x-10 px-6 pb-28 sm:px-10 lg:grid-cols-3 lg:pb-36">
        {THANKS.map((card, i) => (
          <Reveal key={card.to} delay={i * 0.16} y={-50}>
            <div className="sway mx-auto flex max-w-[22rem] flex-col items-center" style={css({ "--t": `${6.5 + i}s`, "--d": `-${i * 2.3}s` })}>
              <div className={`relative w-px bg-gold ${card.thread}`} aria-hidden="true">
                <Flower className="absolute -left-3 bottom-9 size-6" />
                <Flower className="absolute -left-4 bottom-1.5 size-8" />
              </div>
              <div className="relative w-full rounded-b-2xl rounded-t-[11rem] bg-ivory px-9 pb-12 pt-14 text-center shadow-[0_30px_50px_-18px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-2.5 rounded-b-xl rounded-t-[10.4rem] border border-gold/70" aria-hidden="true" />
                <Flower kind={card.flower} className="drift mx-auto h-24 w-32" />
                <h3 className="mt-6 text-[1.9rem] leading-tight text-maroon">{card.to}</h3>
                <p className="mt-3.5 leading-relaxed">{card.text}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Wishes() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,#fffaf0_0%,#f8e6c4_45%,#ecd0a0_100%)]">
        <div className="absolute left-1/2 top-1/2 aspect-square w-[max(150vw,60rem)] -translate-x-1/2 -translate-y-1/2 text-[#b98327]/45 lg:w-[82rem]">
          <Bloom className="size-full">
            <Mandala className="spin size-full" style={css({ "--t": "200s", "--to": "-360deg" })} />
          </Bloom>
        </div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_46rem_26rem_at_50%_50%,rgba(255,250,240,0.96)_35%,transparent)]" />
      </div>
      <div className="scallops z-0" style={css({ "--scallop": "var(--color-wine)" })} />
      <div className="relative z-10 mx-auto max-w-[50rem] px-6 py-36 text-center sm:px-10 lg:py-52">
        <Reveal><Flower kind="lotus" className="drift mx-auto mb-8 h-20 w-28" /></Reveal>
        <RevealHeading text="Sending Love & Happiness Your Way" className="section-title" />
        <Reveal delay={0.12}>
          <p className="mx-auto mt-9 max-w-[37rem] sm:text-[1.35rem] sm:leading-relaxed">
            As you have filled our special day with happiness, we wish the same joy, love, peace, and prosperity in
            your life.
          </p>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-6 max-w-[34rem] font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.6rem)] italic leading-[1.5] text-maroon">
            May your days be filled with beautiful memories, endless smiles, and countless blessings.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export function Closing() {
  return (
    <section className="relative overflow-hidden text-cream">
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_28%_32%,#8a2840_0%,transparent_48%),linear-gradient(#5a0f22,#34060f)]" />
      <div className="scallops z-0" style={css({ "--scallop": "#ecd0a0" })} />
      <div className="relative z-10 mx-auto max-w-[80rem] px-6 pb-16 pt-32 sm:px-10 lg:pt-44">
        <div className="grid items-center gap-x-24 gap-y-20 md:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="relative mx-auto w-[min(72vw,25rem)] md:w-full md:max-w-[27rem]">
            <ArchPortrait slot={closingPhoto} sizes="(min-width: 768px) 430px, 72vw" />
            <Bouquet className="drift absolute -bottom-[9%] -left-[14%] w-[62%] drop-shadow-[0_12px_14px_rgba(0,0,0,0.4)]" />
            <Bouquet className="drift absolute -bottom-[7%] -right-[13%] w-[50%] -scale-x-100 drop-shadow-[0_12px_14px_rgba(0,0,0,0.4)]" />
          </Reveal>
          <div className="text-center md:text-left">
            <RevealHeading text="Forever Grateful, Forever Blessed!" className="section-title !text-champagne" />
            <Reveal delay={0.12}>
              <p className="mx-auto mt-8 max-w-[33rem] sm:text-xl sm:leading-relaxed md:mx-0">
                Thank you for being part of our beautiful beginning. Your presence will always remain a cherished part
                of our story.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="mt-11 font-display text-[clamp(1.8rem,1.3rem+1.9vw,2.9rem)] leading-tight text-ivory">
                <span className="inline-block">{wedding.groom}</span>{" "}
                <span className="inline-block">
                  <em className="mr-1.5 text-gold">&amp;</em> {wedding.bride}
                </span>
              </p>
              <p className="mt-3 text-xl text-champagne">{wedding.date}</p>
            </Reveal>
          </div>
        </div>
        <div className="relative mx-auto mt-24 grid aspect-square w-[min(100%,30rem)] place-items-center">
          <GoldenHeart className="absolute inset-0 size-full" />
          <Reveal delay={1} y={12}>
            <p className="-mt-8 text-center font-display text-[clamp(1.6rem,1.2rem+1.8vw,2.3rem)] italic leading-tight text-champagne">
              With Love
              <br />
              &amp; Gratitude <span className="not-italic">❤️</span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
