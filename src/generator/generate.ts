import type { Bowl, Feel, Hand, StrikeEvent } from "../domain/types";
import { noteWeight } from "../domain/notes";
import { makeRng, type Rng } from "../lib/rng";

// Larger gaps near the start/end, smaller in the middle. p in [0,1].
function arcMultiplier(p: number, arc: boolean): number {
  if (!arc) return 1;
  // sin(pi*p) peaks at 0.5 -> divides the gap there (denser middle).
  return 1.8 - 1.0 * Math.sin(Math.PI * p);
}

function pickBowl(rng: Rng, inventory: Bowl[], feel: Feel, lastId: string | null): Bowl {
  const weights = inventory.map((b) => noteWeight(b.note, feel.params.noteSelection));
  const total = weights.reduce((s, w) => s + w, 0);
  const choose = (): Bowl => {
    let t = rng.next() * total;
    for (let i = 0; i < inventory.length; i++) {
      t -= weights[i];
      if (t <= 0) return inventory[i];
    }
    return inventory[inventory.length - 1];
  };
  let bowl = choose();
  if (inventory.length > 1 && bowl.id === lastId) bowl = choose(); // one reroll to avoid repeats
  return bowl;
}

function generateHand(
  hand: Hand,
  inventory: Bowl[],
  feel: Feel,
  durationSec: number,
  density: number,
  rng: Rng,
): StrikeEvent[] {
  if (density <= 0) return [];
  const events: StrikeEvent[] = [];
  const [holdMin, holdMax] = feel.params.holdRange;
  const baseGap = 60 / density;
  let t = 0;
  let lastId: string | null = null;
  while (t < durationSec) {
    const bowl = pickBowl(rng, inventory, feel, lastId);
    const holdSec = Math.round(rng.randRange(holdMin, holdMax));
    events.push({ hand, bowlId: bowl.id, startSec: Math.round(t), holdSec });
    lastId = bowl.id;
    const p = t / durationSec;
    // gap jitter 0.7..1.3, then arc shaping, never shorter than the hold.
    const gap = baseGap * rng.randRange(0.7, 1.3) * arcMultiplier(p, feel.params.arc);
    t += Math.max(gap, holdSec);
  }
  return events;
}

export function generate(
  inventory: Bowl[],
  feel: Feel,
  durationSec: number,
  seed: number,
): StrikeEvent[] {
  if (inventory.length === 0 || durationSec <= 0) return [];
  const rng = makeRng(seed);
  const left = generateHand("left", inventory, feel, durationSec, feel.params.density, rng);
  const rightDensity = feel.params.density * feel.params.overlap;
  const right = generateHand("right", inventory, feel, durationSec, rightDensity, rng);
  return [...left, ...right].sort((a, b) => a.startSec - b.startSec);
}
