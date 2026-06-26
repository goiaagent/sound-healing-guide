import type { Session } from "../domain/types";
import { getFavorites, removeFavorite } from "../storage/store";
import { feelById } from "../domain/feels";

export function renderFavorites(root: HTMLElement, onPlay: (s: Session) => void): void {
  const draw = () => {
    const favs = getFavorites();
    root.innerHTML = `
      <section class="screen favorites">
        <h1>Favorites</h1>
        ${favs.length === 0 ? `<p class="subtitle">No saved sessions yet.</p>` : ""}
        <ul class="fav-list">
          ${favs.map((f) => `<li>
            <span>${f.name} · ${feelById(f.session.feelId)?.name ?? f.session.feelId}
              · ${Math.round(f.session.durationSec / 60)} min</span>
            <button class="play" data-id="${f.id}">play</button>
            <button class="rm" data-id="${f.id}">delete</button></li>`).join("")}
        </ul>
        <a class="link" href="#/">Back</a>
      </section>`;

    root.querySelectorAll<HTMLButtonElement>(".play").forEach((b) => {
      b.onclick = () => {
        const fav = getFavorites().find((f) => f.id === b.dataset.id)!;
        onPlay(fav.session);
      };
    });
    root.querySelectorAll<HTMLButtonElement>(".rm").forEach((b) => {
      b.onclick = () => { removeFavorite(b.dataset.id!); draw(); };
    });
  };
  draw();
}
