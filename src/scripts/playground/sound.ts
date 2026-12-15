/**
 * Boss Rush sound effects, synthesized with the Web Audio API: no audio files
 * to download. The audio context starts on the first sound, which always
 * follows a click or key press, so browsers allow it.
 */
export type SoundName =
  | 'start'
  | 'quizOpen'
  | 'tick'
  | 'correct'
  | 'wrong'
  | 'hit'
  | 'bonus'
  | 'critical'
  | 'shieldUp'
  | 'block'
  | 'heal'
  | 'hurt'
  | 'bossHeal'
  | 'charge'
  | 'bossDown'
  | 'win'
  | 'lose';

type Wave = OscillatorType;

/** Notes in Hz, so the recipes read as music. */
const NOTE = {
  G3: 196,
  C4: 262,
  E4: 330,
  G4: 392,
  C5: 523,
  E5: 659,
  G5: 784,
  C6: 1047,
  E6: 1319,
  G6: 1568,
  C7: 2093,
} as const;

const MASTER_VOLUME = 0.22;

export function createSound(isEnabled: () => boolean) {
  let context: AudioContext | null = null;
  let master: GainNode | null = null;

  function audio(): { ctx: AudioContext; out: GainNode } | null {
    if (typeof AudioContext === 'undefined') return null;
    if (!context || !master) {
      context = new AudioContext();
      const compressor = context.createDynamicsCompressor();
      master = context.createGain();
      master.gain.value = MASTER_VOLUME;
      master.connect(compressor).connect(context.destination);
    }
    if (context.state === 'suspended') void context.resume();
    return { ctx: context, out: master };
  }

  /** One note with a quick attack and an exponential fade, optionally sliding in pitch. */
  function tone(at: number, frequency: number, duration: number, wave: Wave, volume: number, slideTo?: number) {
    const sound = audio();
    if (!sound) return;
    const { ctx, out } = sound;
    const start = ctx.currentTime + at;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = wave;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (slideTo) oscillator.frequency.exponentialRampToValueAtTime(slideTo, start + duration);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(out);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  }

  /** A burst of filtered noise: impacts and whooshes. */
  function noise(at: number, duration: number, volume: number, filterFrom: number, filterTo = filterFrom) {
    const sound = audio();
    if (!sound) return;
    const { ctx, out } = sound;
    const start = ctx.currentTime + at;
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(filterFrom, start);
    filter.frequency.exponentialRampToValueAtTime(filterTo, start + duration);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    source.connect(filter).connect(gain).connect(out);
    source.start(start);
  }

  function arpeggio(notes: readonly number[], step: number, length: number, wave: Wave, volume: number) {
    notes.forEach((note, index) => tone(index * step, note, length, wave, volume));
  }

  const RECIPES: Record<SoundName, () => void> = {
    start: () => arpeggio([NOTE.C5, NOTE.G5, NOTE.C6], 0.07, 0.16, 'triangle', 0.5),
    quizOpen: () => {
      tone(0, NOTE.E5, 0.09, 'sine', 0.4);
      tone(0.07, NOTE.C6, 0.14, 'sine', 0.4);
    },
    tick: () => tone(0, 1800, 0.035, 'square', 0.12),
    correct: () => arpeggio([NOTE.C6, NOTE.E6, NOTE.G6], 0.06, 0.12, 'triangle', 0.45),
    wrong: () => {
      tone(0, 220, 0.28, 'sawtooth', 0.22, 110);
      tone(0.02, 233, 0.28, 'square', 0.08, 116);
    },
    hit: () => {
      noise(0, 0.12, 0.5, 2500, 400);
      tone(0, 180, 0.16, 'sine', 0.6, 60);
    },
    bonus: () => {
      noise(0, 0.14, 0.55, 3500, 500);
      tone(0, 200, 0.18, 'sine', 0.7, 55);
      tone(0.05, NOTE.E6, 0.18, 'triangle', 0.3);
    },
    critical: () => {
      tone(0, 140, 0.45, 'sine', 0.9, 35);
      noise(0, 0.3, 0.7, 6000, 300);
      arpeggio([NOTE.G5, NOTE.C6, NOTE.E6, NOTE.G6, NOTE.C7], 0.05, 0.18, 'square', 0.16);
    },
    shieldUp: () => {
      noise(0, 0.22, 0.25, 600, 4000);
      tone(0, NOTE.C5, 0.22, 'sine', 0.25, NOTE.C6);
    },
    block: () => {
      tone(0, 1250, 0.22, 'triangle', 0.4);
      tone(0, 1870, 0.18, 'sine', 0.25);
      noise(0, 0.06, 0.3, 8000, 3000);
    },
    heal: () => {
      tone(0, NOTE.C5, 0.35, 'sine', 0.35, NOTE.C6);
      arpeggio([NOTE.E5, NOTE.G5, NOTE.C6], 0.08, 0.2, 'triangle', 0.25);
    },
    hurt: () => {
      tone(0, 320, 0.22, 'square', 0.25, 110);
      noise(0, 0.15, 0.45, 1800, 300);
    },
    bossHeal: () => tone(0, 300, 0.3, 'sine', 0.3, 520),
    charge: () => tone(0, 90, 0.5, 'sawtooth', 0.15, 360),
    bossDown: () => {
      noise(0, 0.45, 0.6, 3000, 150);
      tone(0, 220, 0.5, 'sine', 0.7, 40);
      arpeggio([NOTE.C5, NOTE.E5, NOTE.G5, NOTE.C6], 0.1, 0.22, 'triangle', 0.35);
    },
    win: () => {
      arpeggio([NOTE.C5, NOTE.E5, NOTE.G5], 0.12, 0.2, 'square', 0.18);
      tone(0.36, NOTE.C6, 0.7, 'square', 0.2);
      tone(0.36, NOTE.G5, 0.7, 'triangle', 0.25);
      tone(0.36, NOTE.E5, 0.7, 'triangle', 0.2);
    },
    lose: () => arpeggio([NOTE.G4, NOTE.E4, NOTE.C4, NOTE.G3], 0.18, 0.32, 'triangle', 0.4),
  };

  return {
    /** The shared audio graph, for the background music. */
    output() {
      try {
        return audio();
      } catch {
        return null;
      }
    },
    play(name: SoundName) {
      if (!isEnabled()) return;
      try {
        RECIPES[name]();
      } catch {
        // Sound is decoration: an audio failure must never stop the game.
      }
    },
  };
}
