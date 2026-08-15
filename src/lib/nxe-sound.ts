// Synthesized NXE-style UI sounds via the Web Audio API (no asset downloads).
type Kind = "boot" | "tick" | "snap" | "select" | "back" | "achievement" | "tab";

let ctx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!ctx) ctx = new Ctor();
  if (ctx.state === "suspended") void ctx.resume();
  return ctx;
}

function blip(
  ac: AudioContext,
  {
    freq,
    to,
    dur,
    gain,
    type = "sine",
    delay = 0,
  }: { freq: number; to?: number; dur: number; gain: number; type?: OscillatorType; delay?: number },
) {
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (to) osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.008);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noise(ac: AudioContext, dur: number, gain: number, freq: number) {
  const t0 = ac.currentTime;
  const buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * dur), ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const filter = ac.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = freq;
  const g = ac.createGain();
  g.gain.value = gain;
  src.connect(filter).connect(g).connect(ac.destination);
  src.start(t0);
}

export function playNxe(kind: Kind) {
  const ac = getCtx();
  if (!ac) return;
  switch (kind) {
    case "boot":
      blip(ac, { freq: 180, to: 900, dur: 1.1, gain: 0.07, type: "sine" });
      blip(ac, { freq: 900, to: 300, dur: 1.4, gain: 0.04, type: "triangle", delay: 0.15 });
      noise(ac, 1.2, 0.02, 1200);
      break;
    case "tick":
      blip(ac, { freq: 1500, to: 900, dur: 0.06, gain: 0.06, type: "square" });
      noise(ac, 0.05, 0.03, 3500);
      break;
    case "snap":
      blip(ac, { freq: 700, to: 1400, dur: 0.09, gain: 0.07, type: "triangle" });
      noise(ac, 0.07, 0.04, 2200);
      break;
    case "select":
      blip(ac, { freq: 300, to: 140, dur: 0.22, gain: 0.1, type: "sine" });
      noise(ac, 0.12, 0.05, 700);
      break;
    case "back":
      blip(ac, { freq: 420, to: 200, dur: 0.16, gain: 0.07, type: "triangle" });
      break;
    case "tab": {
      // Short two-note blade chime for switching profile tabs.
      blip(ac, { freq: 880, to: 1320, dur: 0.12, gain: 0.06, type: "sine" });
      blip(ac, { freq: 1320, dur: 0.18, gain: 0.035, type: "triangle", delay: 0.07 });
      noise(ac, 0.06, 0.02, 4200);
      break;
    }
    case "achievement": {
      // Two-note rising chime with a shimmer tail (NXE "achievement unlocked").
      const notes = [784, 1046.5, 1568];
      notes.forEach((f, i) => {
        blip(ac, { freq: f, dur: 0.5, gain: 0.075, type: "sine", delay: i * 0.09 });
        blip(ac, { freq: f * 2, dur: 0.35, gain: 0.025, type: "triangle", delay: i * 0.09 });
      });
      noise(ac, 0.3, 0.015, 5200);
      break;
    }
  }
}
