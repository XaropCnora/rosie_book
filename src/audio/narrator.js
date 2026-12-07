// ─────────────────────────────────────────────────────────────
// Narrator: plays a clip of Rosie's recording and reports the
// playhead so captions can follow along.
//
// For now there is no audio file, so `SimulatedClock` advances
// the time in real time and nothing is heard. When the recording
// arrives, set `recording.src` and swap in `HowlerBackend` below:
// the rest of the app does not change.
//
//   import { Howl } from 'howler';
//   class HowlerBackend {
//     constructor(src, clips) {
//       const sprite = Object.fromEntries(Object.entries(clips).map(
//         ([id, c]) => [id, [c.range[0] * 1000, (c.range[1] - c.range[0]) * 1000]]));
//       this.howl = new Howl({ src: [src], sprite });
//     }
//     play(id)  { this.howl.stop(); this.soundId = this.howl.play(id); }
//     pause()   { this.howl.pause(this.soundId); }
//     resume()  { this.howl.play(this.soundId); } // play(soundId) continues where it paused
//     stop()    { this.howl.stop(); }
//     time()    { return this.howl.seek(this.soundId); } // seconds in the file
//   }
// ─────────────────────────────────────────────────────────────
import { useEffect, useState, useSyncExternalStore } from 'react';

class SimulatedClock {
  constructor() { this.range = null; this.started = 0; this.pausedAt = null; }
  play(range) { this.range = range; this.started = performance.now(); this.pausedAt = null; }
  pause() { if (this.range && this.pausedAt == null) this.pausedAt = performance.now(); }
  resume() {
    if (this.pausedAt == null) return;
    this.started += performance.now() - this.pausedAt; // skip the time spent paused
    this.pausedAt = null;
  }
  stop() { this.range = null; this.pausedAt = null; }
  time() {
    if (!this.range) return null;
    const now = this.pausedAt ?? performance.now();
    const t = this.range[0] + (now - this.started) / 1000;
    return t >= this.range[1] ? null : t;
  }
}

const IDLE = { clip: null, t: null, paused: false };

function createNarrator(clips) {
  const backend = new SimulatedClock();
  let state = IDLE;
  const subs = new Set();
  const emit = () => subs.forEach((f) => f());
  let raf = 0;
  const tick = () => {
    const t = backend.time();
    if (t == null) { state = IDLE; emit(); return; }
    state = { clip: state.clip, t, paused: false };
    emit();
    raf = requestAnimationFrame(tick);
  };
  return {
    subscribe(f) { subs.add(f); return () => subs.delete(f); },
    get() { return state; },
    play(id) {
      cancelAnimationFrame(raf);
      backend.play(clips[id].range);
      state = { clip: id, t: clips[id].range[0], paused: false };
      emit();
      raf = requestAnimationFrame(tick);
    },
    pause() {
      if (!state.clip || state.paused) return;
      cancelAnimationFrame(raf);
      backend.pause();
      state = { ...state, paused: true };
      emit();
    },
    resume() {
      if (!state.clip || !state.paused) return;
      backend.resume();
      state = { ...state, paused: false };
      emit();
      raf = requestAnimationFrame(tick);
    },
    stop() { cancelAnimationFrame(raf); backend.stop(); state = IDLE; emit(); },
    // Same clip: pause or resume. Another clip: start it from the beginning.
    toggle(id) {
      if (state.clip !== id) this.play(id);
      else if (state.paused) this.resume();
      else this.pause();
    },
  };
}

let narrator = null;
export function initNarrator(clips) { narrator = createNarrator(clips); return narrator; }
export function useNarrator() {
  const s = useSyncExternalStore(narrator.subscribe, narrator.get);
  return {
    ...s,
    play: (id) => narrator.play(id), stop: () => narrator.stop(), toggle: (id) => narrator.toggle(id),
    pause: () => narrator.pause(), resume: () => narrator.resume(),
  };
}

// Fades scenes in as they enter the viewport (what Scrollama does,
// via IntersectionObserver). Returns [ref, visible].
export function useInView(threshold = 0.25) {
  const [el, setEl] = useState(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setSeen(true); }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [el, threshold]);
  return [setEl, seen];
}
