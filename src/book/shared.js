// A tiny shared store. During a page turn the same spread can be drawn
// two or three times (the static page plus the turning leaf), so any
// interactive state (selected place, tide level…) lives here, keyed by
// name, and every copy stays in sync.
import { useSyncExternalStore } from 'react';

const values = new Map();
const subs = new Set();
const notify = () => subs.forEach((f) => f());
const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };

export function useShared(key, initial) {
  if (!values.has(key)) values.set(key, initial);
  const v = useSyncExternalStore(subscribe, () => values.get(key));
  const set = (next) => {
    values.set(key, typeof next === 'function' ? next(values.get(key)) : next);
    notify();
  };
  return [v, set];
}
