import type { Note } from "../domain/types";
import { NOTE_ORDER, chakraFor } from "../domain/notes";
import { getInventory, setInventory } from "../storage/store";

export function renderMyBowls(root: HTMLElement, onDone: () => void): void {
  let bowls = getInventory();

  const draw = () => {
    root.innerHTML = `
      <section class="screen my-bowls">
        <h1>My Bowls</h1>
        <p class="subtitle">Add each singing bowl you own.</p>
        <div class="note-picker">
          ${NOTE_ORDER.map((n) => {
            const { chakra, color } = chakraFor(n);
            return `<button class="note-btn" data-note="${n}" style="--c:${color}">
              <span class="n">${n}</span><span class="ch">${chakra}</span></button>`;
          }).join("")}
        </div>
        <ul class="bowl-list">
          ${bowls.map((b) => {
            const { chakra, color } = chakraFor(b.note);
            return `<li style="--c:${color}"><span>${b.note} · ${chakra}</span>
              <button class="rm" data-id="${b.id}">remove</button></li>`;
          }).join("")}
        </ul>
        <button class="primary done" ${bowls.length ? "" : "disabled"}>Done</button>
      </section>`;

    root.querySelectorAll<HTMLButtonElement>(".note-btn").forEach((btn) => {
      btn.onclick = () => {
        const note = btn.dataset.note as Note;
        bowls = [...bowls, { id: crypto.randomUUID(), note }];
        setInventory(bowls);
        draw();
      };
    });
    root.querySelectorAll<HTMLButtonElement>(".rm").forEach((btn) => {
      btn.onclick = () => {
        bowls = bowls.filter((b) => b.id !== btn.dataset.id);
        setInventory(bowls);
        draw();
      };
    });
    root.querySelector<HTMLButtonElement>(".done")!.onclick = onDone;
  };

  draw();
}
