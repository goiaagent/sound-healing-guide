export interface Rng {
  next(): number;
  randRange(min: number, max: number): number;
  randInt(minInclusive: number, maxExclusive: number): number;
}

export function makeRng(seed: number): Rng {
  let state = seed | 0;

  function next(): number {
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), state | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function randRange(min: number, max: number): number {
    return min + next() * (max - min);
  }

  function randInt(minInclusive: number, maxExclusive: number): number {
    return minInclusive + Math.floor(next() * (maxExclusive - minInclusive));
  }

  return { next, randRange, randInt };
}
