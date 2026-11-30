/**
 * Sound effects, off until the player turns them on. The choice is kept in localStorage, and
 * nothing is downloaded until sound is on. The files live in the site's public/sounds folder
 * (CC0, from assets/sounds).
 */

export type Sound = "card" | "slide" | "tile" | "shake" | "throw" | "deal" | "gather" | "stamp";

/** Each sound has a few takes; one is picked at random so repeats don't sound mechanical. */
const FILES: Record<Sound, string[]> = {
  card: ["cardPlace1", "cardPlace2", "cardPlace3"],
  // One take, always the same: drawing should sound like a single card every time.
  slide: ["cardSlide2"],
  tile: ["chipsCollide1", "chipsCollide2", "chipsCollide3"],
  shake: ["dieShuffle1"],
  throw: ["dieThrow1", "dieThrow2"],
  // Not files of their own: each is mixed once from the takes above (see RIFFLES), then played as one clip.
  deal: [],
  gather: [],
  stamp: [],
};

/** One take in a mixed clip: which file, when (seconds), how loud, and how fast it plays. */
interface Hit {
  file: string;
  at: number;
  gain?: number;
  rate?: number;
}

/**
 * Sounds made of several takes, rendered once into a single clip.
 * - deal: card snaps going down in a quick run.
 * - gather: the waste scooped back into a deck: two overlapping sweeps, the second slower and
 *   softer so it doesn't sound like an echo, then a soft tap as the deck squares up.
 * - stamp: a rubber stamp coming down (War's WAR!): a card snap slowed right down into a deep
 *   thump, a second one for body, and a low woody knock of chips.
 */
const RIFFLES: Partial<Record<Sound, Hit[]>> = {
  deal: [0, 1, 2, 3, 4].map((i) => ({ file: FILES.card[i % 3], at: i * 0.065, gain: 1 - i * 0.1 })),
  gather: [
    { file: "cardSlide2", at: 0, gain: 0.9, rate: 0.85 },
    { file: "cardSlide2", at: 0.09, gain: 0.55, rate: 0.7 },
    { file: "cardPlace1", at: 0.3, gain: 0.45, rate: 0.9 },
  ],
  stamp: [
    { file: "cardPlace1", at: 0, gain: 1, rate: 0.42 },
    { file: "cardPlace3", at: 0.004, gain: 0.7, rate: 0.6 },
    { file: "chipsCollide1", at: 0.01, gain: 0.3, rate: 0.5 },
  ],
};

const KEY = "sound-on";
/** Moves made in a burst (an auto-finish) play one sound, not a pile-up. */
const GAP_MS = 45;
const VOLUME = 0.55;

let on: boolean | null = null;
let ctx: AudioContext | null = null;
let lastAt = 0;
const buffers = new Map<string, Promise<AudioBuffer | null>>();
const listeners = new Set<() => void>();

/** Whether sound is on. Off by default. */
export function soundOn(): boolean {
  if (on === null) {
    try {
      on = localStorage.getItem(KEY) === "1";
    } catch {
      on = false;
    }
  }
  return on;
}

export function setSoundOn(value: boolean) {
  on = value;
  try {
    localStorage.setItem(KEY, value ? "1" : "0");
  } catch {
    // Private mode or blocked storage: on for this page view only.
  }
  listeners.forEach((f) => f());
  // Turning sound on is a click, which is what lets the browser start audio. Play one so the
  // player hears that it worked, and fetch the rest while they're here.
  if (value) {
    warm();
    playSound("card");
  }
}

/** Fetches and prepares every sound, so none waits on the network when it's first played. */
function warm() {
  const audio = context();
  if (!audio) return;
  for (const name of Object.values(FILES).flat()) load(name);
  for (const sound of Object.keys(RIFFLES) as Sound[]) riffle(sound, audio);
}

// With sound already on from an earlier visit, the first click or key wakes the audio and
// fetches the sounds, in the moment before the move it makes needs one.
if (typeof window !== "undefined") {
  const wake = () => {
    if (soundOn()) warm();
  };
  window.addEventListener("pointerdown", wake, { capture: true, once: true });
  window.addEventListener("keydown", wake, { capture: true, once: true });
}

export function subscribeSound(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function context() {
  if (!ctx) {
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return null;
    ctx = new Ctor();
  }
  if (ctx.state === "suspended") ctx.resume().catch(() => {});
  return ctx;
}

/**
 * Where a take starts: the first moment it gets this loud, as a share of its peak. The recordings
 * open with up to 0.4s of silence, and some card snaps have a faint tap before the real one,
 * which sounds like two cards. Single hits start at the main hit; the cup's rattle keeps its build-up.
 */
const ONSET: Record<string, number> = { dieShuffle1: 0.1, dieThrow1: 0.1, dieThrow2: 0.1 };
const HIT_ONSET = 0.6;

/** The take from its onset on, so it sounds the moment it's played. */
function trim(audio: BaseAudioContext, buffer: AudioBuffer, share: number) {
  const data = buffer.getChannelData(0);
  let peak = 0;
  for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i]));
  let at = 0;
  while (at < data.length && Math.abs(data[at]) < peak * share) at++;
  // A few milliseconds before the onset, so the attack isn't clipped.
  at = Math.max(0, at - Math.round(buffer.sampleRate * 0.004));
  if (at === 0) return buffer;
  const out = audio.createBuffer(buffer.numberOfChannels, buffer.length - at, buffer.sampleRate);
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) out.copyToChannel(buffer.getChannelData(ch).subarray(at), ch);
  return out;
}

function load(name: string) {
  let buffer = buffers.get(name);
  if (!buffer) {
    const audio = context();
    buffer = audio
      ? fetch(`/sounds/${name}.ogg`)
          .then((r) => r.arrayBuffer())
          .then((data) => audio.decodeAudioData(data))
          .then((decoded) => trim(audio, decoded, ONSET[name] ?? HIT_ONSET))
          .catch(() => null) // Offline, or a browser that can't decode it: stay quiet.
      : Promise.resolve(null);
    buffers.set(name, buffer);
  }
  return buffer;
}

const riffles = new Map<Sound, Promise<AudioBuffer | null>>();

/**
 * A riffle as one clip, rendered once offline and kept. Playing it is then a single sound however
 * many cards move, which keeps weaker devices smooth.
 */
function riffle(sound: Sound, audio: AudioContext) {
  const hits = RIFFLES[sound];
  if (!hits) return Promise.resolve(null);
  let clip = riffles.get(sound);
  if (!clip) {
    clip = Promise.all(hits.map((hit) => load(hit.file))).then((takes) => {
      if (takes.some((t) => !t) || typeof OfflineAudioContext === "undefined") return null;
      const end = Math.max(...hits.map((hit, i) => hit.at + takes[i]!.duration / (hit.rate ?? 1)));
      const mix = new OfflineAudioContext(1, Math.ceil(end * audio.sampleRate), audio.sampleRate);
      hits.forEach((hit, i) => {
        const source = mix.createBufferSource();
        const gain = mix.createGain();
        source.buffer = takes[i];
        source.playbackRate.value = hit.rate ?? 1;
        gain.gain.value = hit.gain ?? 1;
        source.connect(gain).connect(mix.destination);
        source.start(hit.at);
      });
      return mix.startRendering().catch(() => null);
    });
    riffles.set(sound, clip);
  }
  return clip;
}

/**
 * Plays a sound on arriving at a page, if the browser allows it yet: true after the player has
 * clicked on the site (a link to another game), false on a fresh load, where browsers block
 * sound until the first click.
 */
export function playSoundOnArrival(sound: Sound) {
  if (typeof navigator === "undefined" || !navigator.userActivation?.hasBeenActive) return;
  playSound(sound);
}

const quiet = () => {};

/**
 * Plays a sound if sound is on. Safe to call anywhere, any time. Returns a function that cuts the
 * sound short with a quick fade, for a recording longer than what it goes with (the cup's rattle).
 */
export function playSound(sound: Sound): () => void {
  if (typeof window === "undefined" || !soundOn()) return quiet;
  const now = performance.now();
  if (now - lastAt < GAP_MS) return quiet;
  lastAt = now;
  const takes = FILES[sound];
  const audio = context();
  if (!audio) return quiet;
  let stopped = false;
  let fade: (() => void) | null = null;
  const clip = RIFFLES[sound] ? riffle(sound, audio) : load(takes[Math.floor(Math.random() * takes.length)]);
  clip.then((buffer) => {
    // Still blocked (no click yet): stay quiet rather than play late, once the player clicks.
    if (!buffer || stopped || audio.state !== "running") return;
    const source = audio.createBufferSource();
    const gain = audio.createGain();
    gain.gain.value = VOLUME;
    source.buffer = buffer;
    source.connect(gain).connect(audio.destination);
    source.start();
    fade = () => {
      const at = audio.currentTime;
      gain.gain.setValueAtTime(gain.gain.value, at);
      gain.gain.linearRampToValueAtTime(0, at + 0.06);
      source.stop(at + 0.07);
    };
  });
  return () => {
    stopped = true;
    fade?.();
  };
}
