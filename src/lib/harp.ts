/**
 * A quiet, endless harp piece played with the Web Audio API, so the page has
 * music without shipping an audio file. Used when no `musicFile` is configured.
 */
const CHORDS = [
  [50, 57, 62, 66, 69, 74],
  [47, 54, 62, 66, 71, 74],
  [43, 50, 59, 62, 67, 74],
  [45, 52, 61, 64, 69, 73],
  [42, 50, 57, 62, 66, 69],
  [43, 50, 59, 64, 67, 71],
  [40, 52, 59, 62, 67, 71],
  [45, 52, 57, 62, 64, 69],
];
const PATTERN = [0, 2, 3, 4, 5, 4, 3, 2];
const MELODY = [78, null, 76, 74, null, 76, 78, null, 79, 78, null, 74, 76, null, 73, null];
const STEP = 0.36;

const frequency = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

export function createHarp() {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;

  const seconds = 3.2;
  const impulse = ctx.createBuffer(2, ctx.sampleRate * seconds, ctx.sampleRate);
  for (let c = 0; c < 2; c++) {
    const data = impulse.getChannelData(c);
    for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3;
  }
  const reverb = ctx.createConvolver();
  reverb.buffer = impulse;
  const wet = ctx.createGain();
  wet.gain.value = 0.4;
  master.connect(ctx.destination);
  master.connect(reverb).connect(wet).connect(ctx.destination);

  const pluck = (midi: number, at: number, volume: number, length: number) => {
    const envelope = ctx.createGain();
    envelope.gain.setValueAtTime(0, at);
    envelope.gain.linearRampToValueAtTime(volume, at + 0.008);
    envelope.gain.exponentialRampToValueAtTime(0.0001, at + length);
    envelope.connect(master);
    for (const [type, multiple, level] of [["triangle", 1, 1], ["sine", 2, 0.28]] as const) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.value = frequency(midi) * multiple;
      gain.gain.value = level;
      osc.connect(gain).connect(envelope);
      osc.start(at);
      osc.stop(at + length);
    }
  };

  let step = 0;
  let next = 0;
  let timer: ReturnType<typeof setInterval> | undefined;

  const schedule = () => {
    // Background tabs throttle timers; skip ahead rather than rushing to catch up.
    if (next < ctx.currentTime) next = ctx.currentTime + 0.05;
    while (next < ctx.currentTime + 1.5) {
      const bar = Math.floor(step / 8);
      const beat = step % 8;
      const chord = CHORDS[bar % CHORDS.length];
      const at = next + Math.random() * 0.014;
      pluck(chord[PATTERN[beat]], at, beat === 0 ? 0.2 : 0.1 + Math.random() * 0.03, beat === 0 ? 4 : 2.4);
      // The melody joins after one full pass of the harmony, then rests every other pass.
      if (Math.floor(bar / 8) % 2 === 1 && beat % 4 === 0) {
        const note = MELODY[(step / 4) % MELODY.length];
        if (note) pluck(note, at, 0.13, 3);
      }
      next += STEP;
      step++;
    }
  };

  return {
    async play() {
      await ctx.resume();
      clearInterval(timer);
      schedule();
      timer = setInterval(schedule, 400);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.55, ctx.currentTime, 0.8);
    },
    pause() {
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
    },
    close() {
      clearInterval(timer);
      void ctx.close();
    },
  };
}
