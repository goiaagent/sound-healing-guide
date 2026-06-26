import type { Bowl, Hand, Session, StrikeEvent } from "../domain/types";
import { Clock } from "../lib/clock";
import { activeForHand, nextForHand, circleSvg, ringDashoffset, CIRCUMFERENCE } from "./render";
import { addFavorite } from "../storage/store";

export interface PlayerHandle {
  el: HTMLElement;
  stop(): void;
}

// Identity of what a slot is currently showing, so we only rebuild the DOM
// (and re-trigger the pop animation) when the event actually changes.
function slotKey(active: StrikeEvent | null, next: StrikeEvent | null): string {
  if (active) return `a:${active.startSec}:${active.bowlId}`;
  return `e:${next ? next.startSec + ":" + next.bowlId : "none"}`;
}

export function mountPlayer(
  session: Session,
  inventory: Bowl[],
  onExit: () => void,
): PlayerHandle {
  const bowlsById = new Map(inventory.map((b) => [b.id, b]));
  const clock = new Clock();
  let raf = 0;
  let wakeLock: WakeLockSentinel | null = null;

  const el = document.createElement("div");
  el.className = "player";
  el.innerHTML = `
    <div class="player-top">
      <span class="feel-name"></span>
      <span class="time"></span>
      <div class="progress"><i></i></div>
    </div>
    <div class="circles"><div class="left"></div><div class="right"></div></div>
    <div class="rotate-hint">Rotate your device to landscape 🔄</div>
    <div class="player-controls">
      <button class="pause">Pause</button>
      <button class="save">Save</button>
      <button class="end">End</button>
    </div>`;

  const slots: Record<Hand, HTMLDivElement> = {
    left: el.querySelector<HTMLDivElement>(".left")!,
    right: el.querySelector<HTMLDivElement>(".right")!,
  };
  const keys: Record<Hand, string | null> = { left: null, right: null };
  const timeEl = el.querySelector<HTMLSpanElement>(".time")!;
  const progEl = el.querySelector<HTMLElement>(".progress i")!;
  const pauseBtn = el.querySelector<HTMLButtonElement>(".pause")!;

  const fmt = (s: number) =>
    `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  function renderHand(hand: Hand, t: number) {
    const active = activeForHand(session.events, hand, t);
    const next = nextForHand(session.events, hand, t);
    const key = slotKey(active, next);
    const label = hand === "left" ? "LEFT HAND" : "RIGHT HAND";
    if (key !== keys[hand]) {
      // Event changed: rebuild the slot once (this plays the pop animation).
      slots[hand].innerHTML = circleSvg(active, next, t, bowlsById, label);
      keys[hand] = key;
    } else if (active) {
      // Same event: just update the draining ring and the remaining seconds.
      const fill = slots[hand].querySelector<SVGCircleElement>(".ring-fill");
      if (fill) fill.setAttribute("stroke-dashoffset", String(ringDashoffset(active, t, CIRCUMFERENCE)));
      const secs = slots[hand].querySelector<HTMLDivElement>(".secs");
      if (secs) secs.textContent = `hold ${Math.max(0, Math.ceil(active.startSec + active.holdSec - t))}s`;
    }
  }

  function frame() {
    const t = clock.elapsedSec();
    renderHand("left", t);
    renderHand("right", t);
    timeEl.textContent = `${fmt(t)} / ${fmt(session.durationSec)}`;
    progEl.style.width = `${Math.min(100, (t / session.durationSec) * 100)}%`;
    if (t >= session.durationSec) { cleanup(); onExit(); return; }
    raf = requestAnimationFrame(frame);
  }

  function cleanup() {
    cancelAnimationFrame(raf);
    wakeLock?.release().catch(() => {});
    wakeLock = null;
  }

  pauseBtn.onclick = () => {
    if (clock.running) { clock.pause(); pauseBtn.textContent = "Resume"; }
    else { clock.resume(); pauseBtn.textContent = "Pause"; }
  };
  el.querySelector<HTMLButtonElement>(".save")!.onclick = () => {
    const name = prompt("Name this session", "My session");
    if (name) addFavorite(name, session);
  };
  el.querySelector<HTMLButtonElement>(".end")!.onclick = () => { cleanup(); onExit(); };

  // Best-effort wake lock; ignore if unsupported.
  navigator.wakeLock?.request("screen").then((wl) => (wakeLock = wl)).catch(() => {});

  clock.start();
  raf = requestAnimationFrame(frame);
  return { el, stop: cleanup };
}
