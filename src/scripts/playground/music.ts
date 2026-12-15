/**
 * Background music for the Claude Code fight: an original piece that mixes a
 * baroque harpsichord (arpeggios, counterpoint) with an electronic beat (kick,
 * hats, pumping bass), all synthesized like a MIDI file, so there is nothing to
 * download. 64 bars in D minor at 132 BPM (about 2 minutes), then it loops.
 */

export interface AudioOut {
  ctx: AudioContext;
  out: GainNode;
}

const BPM = 132;
const BEAT = 60 / BPM;
const STEP = BEAT / 4; // sixteenth note
const STEPS_PER_BAR = 16;
const MUSIC_VOLUME = 0.55;
const LOOKAHEAD_MS = 25;
const SCHEDULE_AHEAD = 0.12;

/** Chords as MIDI notes (root position, middle octave). */
const CHORD: Record<string, readonly number[]> = {
  Dm: [62, 65, 69],
  Bb: [58, 62, 65],
  F: [65, 69, 72],
  C: [60, 64, 67],
  Gm: [55, 58, 62],
  A: [57, 61, 64],
  A7: [57, 61, 67],
  Edim: [64, 67, 70],
};

// Two 8-bar progressions, one chord per bar.
const VERSE = ['Dm', 'Bb', 'F', 'C', 'Gm', 'Dm', 'A', 'A7'] as const;
const CHORUS = ['Dm', 'Gm', 'C', 'F', 'Bb', 'Edim', 'A', 'Dm'] as const;

interface Section {
  progression: readonly string[];
  arp: 'none' | 'half' | 'full';
  drums: 'none' | 'kick' | 'full' | 'build';
  bass: boolean;
  lead: 'none' | 'motif' | 'high' | 'slow' | 'thirds';
  pad: boolean;
}

/** The form of the piece: 8 sections of 8 bars. */
const FORM: readonly Section[] = [
  { progression: VERSE, arp: 'full', drums: 'none', bass: false, lead: 'none', pad: true },
  { progression: VERSE, arp: 'full', drums: 'kick', bass: true, lead: 'none', pad: false },
  { progression: CHORUS, arp: 'full', drums: 'full', bass: true, lead: 'motif', pad: false },
  { progression: VERSE, arp: 'full', drums: 'full', bass: true, lead: 'high', pad: false },
  { progression: VERSE, arp: 'half', drums: 'none', bass: false, lead: 'slow', pad: true },
  { progression: CHORUS, arp: 'full', drums: 'build', bass: true, lead: 'none', pad: false },
  { progression: VERSE, arp: 'full', drums: 'full', bass: true, lead: 'thirds', pad: true },
  { progression: CHORUS, arp: 'full', drums: 'full', bass: true, lead: 'high', pad: false },
];

const BARS = FORM.length * 8;

/** Harpsichord figure over the chord, one note per sixteenth: low, high, middle, high. */
const ARP_FIGURE = [0, 2, 1, 2, 3, 2, 1, 2, 0, 2, 1, 2, 4, 3, 2, 1] as const;

/** Lead rhythm: [step in the bar, length in steps, chord tone index (3 = octave)]. */
const MOTIF: readonly (readonly [number, number, number])[] = [
  [0, 3, 3],
  [3, 1, 2],
  [4, 2, 1],
  [6, 2, 2],
  [8, 4, 3],
  [12, 2, 4],
  [14, 2, 2],
];

const frequency = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** Chord tone `index`: 0-2 the triad, 3+ the next octave up. */
function chordTone(chord: readonly number[], index: number) {
  return chord[index % chord.length] + 12 * Math.floor(index / chord.length);
}

/** One synth note with a fast attack and an exponential decay. */
function tone(
  ctx: AudioContext,
  out: AudioNode,
  midi: number,
  at: number,
  length: number,
  wave: OscillatorType,
  volume: number,
  cutoff = 4000,
) {
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();
  osc.type = wave;
  osc.frequency.setValueAtTime(frequency(midi), at);
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(cutoff, at);
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(volume, at + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
  osc.connect(filter).connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + length + 0.02);
}

/** An electronic kick: a sine dropping in pitch. */
function kick(ctx: AudioContext, out: AudioNode, at: number) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.setValueAtTime(140, at);
  osc.frequency.exponentialRampToValueAtTime(42, at + 0.12);
  gain.gain.setValueAtTime(0.9, at);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.22);
  osc.connect(gain).connect(out);
  osc.start(at);
  osc.stop(at + 0.25);
}

export function createMusic(audio: () => AudioOut | null, isEnabled: () => boolean) {
  let timer: number | null = null;
  let bus: GainNode | null = null;
  let step = 0;
  let nextTime = 0;
  let noise: AudioBuffer | null = null;

  function noiseBuffer(ctx: AudioContext) {
    if (noise) return noise;
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    return noise;
  }

  function hiss(
    ctx: AudioContext,
    out: AudioNode,
    at: number,
    length: number,
    type: BiquadFilterType,
    cutoff: number,
    volume: number,
  ) {
    const source = ctx.createBufferSource();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = noiseBuffer(ctx);
    filter.type = type;
    filter.frequency.setValueAtTime(cutoff, at);
    gain.gain.setValueAtTime(volume, at);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    source.connect(filter).connect(gain).connect(out);
    source.start(at);
    source.stop(at + length + 0.02);
  }

  /** Schedules one sixteenth of the piece. */
  function playStep(ctx: AudioContext, out: AudioNode, index: number, at: number) {
    const bar = Math.floor(index / STEPS_PER_BAR) % BARS;
    const inBar = index % STEPS_PER_BAR;
    const section = FORM[Math.floor(bar / 8)];
    const barInSection = bar % 8;
    const chord = CHORD[section.progression[barInSection]];

    // Harpsichord: bright square, short decay, an octave above the chord on the last bars of a section.
    const arpEvery = section.arp === 'half' ? 2 : 1;
    if (section.arp !== 'none' && inBar % arpEvery === 0) {
      const lift = barInSection >= 6 ? 12 : 0;
      tone(ctx, out, chordTone(chord, ARP_FIGURE[inBar]) + lift, at, STEP * 1.6, 'square', 0.05, 2600);
    }

    // Pad: soft detuned saws holding the chord for the whole bar.
    if (section.pad && inBar === 0) {
      for (const note of chord) {
        tone(ctx, out, note - 12, at, BEAT * 4, 'sawtooth', 0.018, 900);
        tone(ctx, out, note - 12 + 0.1, at, BEAT * 4, 'sawtooth', 0.014, 900);
      }
    }

    // Bass: pumping eighths on the root, an octave jump on the off-beat.
    if (section.bass && inBar % 2 === 0) {
      const root = chord[0] - 24 + (inBar % 4 === 2 ? 12 : 0);
      tone(ctx, out, root, at, STEP * 1.8, 'sawtooth', 0.11, 700);
    }

    // Drums: four on the floor, off-beat hats, a clap on 2 and 4; the build doubles the hats and adds a snare roll.
    if (section.drums !== 'none' && inBar % 4 === 0) kick(ctx, out, at);
    if (section.drums === 'full' || section.drums === 'build') {
      if (inBar % 4 === 2) hiss(ctx, out, at, 0.05, 'highpass', 7000, 0.12);
      if (inBar === 4 || inBar === 12) hiss(ctx, out, at, 0.14, 'bandpass', 1800, 0.28);
    }
    if (section.drums === 'build') {
      if (inBar % 2 === 1) hiss(ctx, out, at, 0.03, 'highpass', 8000, 0.07);
      if (barInSection === 7 && inBar >= 8) hiss(ctx, out, at, 0.06, 'bandpass', 2200, 0.05 + 0.03 * (inBar - 8));
    }

    // Lead: a square-wave melody from the chord tones, in several shapes.
    if (section.lead === 'none') return;
    if (section.lead === 'slow') {
      if (inBar === 0)
        tone(ctx, out, chordTone(chord, 3 + (barInSection % 3)) + 12, at, BEAT * 3.5, 'triangle', 0.09, 3000);
      return;
    }
    const lift = section.lead === 'high' ? 12 : 0;
    // Every other bar answers the motif one chord tone higher, like a sequence.
    const shift = barInSection % 2;
    for (const [start, length, toneIndex] of MOTIF) {
      if (start !== inBar) continue;
      const note = chordTone(chord, toneIndex + shift) + 12 + lift;
      tone(ctx, out, note, at, STEP * length * 0.95, 'square', 0.06, 3500);
      if (section.lead === 'thirds') tone(ctx, out, note - 3, at, STEP * length * 0.95, 'triangle', 0.05, 3000);
    }
  }

  function tick() {
    const target = audio();
    if (!target || !bus) return;
    const { ctx } = target;
    while (nextTime < ctx.currentTime + SCHEDULE_AHEAD) {
      try {
        playStep(ctx, bus, step, nextTime);
      } catch {
        // Music is decoration: a failed note must never stop the game.
      }
      step += 1;
      nextTime += STEP;
    }
  }

  function stop() {
    if (timer !== null) window.clearInterval(timer);
    timer = null;
    if (bus) {
      const current = bus;
      const ctx = current.context;
      current.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.3);
      window.setTimeout(() => current.disconnect(), 1500);
    }
    bus = null;
  }

  return {
    /** Starts from the first bar; does nothing when sound is off or already playing. */
    start() {
      if (timer !== null || !isEnabled()) return;
      const target = audio();
      if (!target) return;
      const { ctx, out } = target;
      bus = ctx.createGain();
      bus.gain.setValueAtTime(0.0001, ctx.currentTime);
      bus.gain.exponentialRampToValueAtTime(MUSIC_VOLUME, ctx.currentTime + 1.5);
      bus.connect(out);
      step = 0;
      nextTime = ctx.currentTime + 0.1;
      timer = window.setInterval(tick, LOOKAHEAD_MS);
      tick();
    },
    stop,
    get playing() {
      return timer !== null;
    },
  };
}
