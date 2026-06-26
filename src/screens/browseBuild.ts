import type { Session } from "../domain/types";
import { FEELS, feelById } from "../domain/feels";
import { getInventory } from "../storage/store";
import { generate } from "../generator/generate";
import { adaptInventoryToFeel } from "../generator/adapt";
import { chakraFor } from "../domain/notes";

const DURATIONS = [15, 30, 45, 60];

export function renderBrowseBuild(root: HTMLElement, onStart: (s: Session) => void): void {
  const inventory = getInventory();
  let feelId = FEELS[0].id;
  let minutes = 30;

  const draw = () => {
    const feel = feelById(feelId)!;
    const adaptation = adaptInventoryToFeel(inventory, feel.preferredNotes);
    const notice = adaptation.adapted && adaptation.missingNotes.length
      ? `<p class="notice">Adapted to your bowls — ${feel.name} usually uses
          ${adaptation.missingNotes.map((n) => chakraFor(n).chakra).join(", ")},
          which you don't have. It'll use your other bowls instead.</p>`
      : "";
    root.innerHTML = `
      <section class="screen browse">
        <h1>Choose a session</h1>
        <h2>Feel</h2>
        <div class="feel-list">
          ${FEELS.map((f) => `<button class="feel ${f.id === feelId ? "sel" : ""}" data-feel="${f.id}">
            <strong>${f.name}</strong><span>${f.description}</span></button>`).join("")}
        </div>
        ${notice}
        <h2>Duration</h2>
        <div class="dur-list">
          ${DURATIONS.map((m) => `<button class="dur ${m === minutes ? "sel" : ""}" data-min="${m}">${m} min</button>`).join("")}
        </div>
        <button class="primary start">Begin</button>
        <a class="link" href="#/favorites">Favorites</a>
        <a class="link" href="#/bowls">Edit my bowls</a>
      </section>`;

    root.querySelectorAll<HTMLButtonElement>(".feel").forEach((b) => {
      b.onclick = () => { feelId = b.dataset.feel!; draw(); };
    });
    root.querySelectorAll<HTMLButtonElement>(".dur").forEach((b) => {
      b.onclick = () => { minutes = Number(b.dataset.min); draw(); };
    });
    root.querySelector<HTMLButtonElement>(".start")!.onclick = () => {
      const seed = Math.floor(Math.random() * 1e9);
      const durationSec = minutes * 60;
      const session: Session = {
        id: crypto.randomUUID(), feelId, durationSec,
        createdAt: Date.now(), seed,
        events: generate(inventory, feel, durationSec, seed),
      };
      onStart(session);
    };
  };

  draw();
}
