import type { Session } from "./domain/types";
import { getInventory } from "./storage/store";
import { renderMyBowls } from "./screens/myBowls";
import { renderBrowseBuild } from "./screens/browseBuild";
import { renderFavorites } from "./screens/favorites";
import { mountPlayer } from "./player/player";

const app = document.querySelector<HTMLDivElement>("#app")!;

function go(hash: string) {
  // If the hash is already current (e.g. exiting the player, which is mounted
  // without a hash change), setting it again won't fire hashchange — render directly.
  const current = location.hash || "#/";
  if (current === hash) {
    route();
  } else {
    location.hash = hash; // triggers hashchange -> route
  }
}

function play(session: Session) {
  app.innerHTML = "";
  const handle = mountPlayer(session, getInventory(), () => go("#/"));
  app.appendChild(handle.el);
}

function route() {
  const hash = location.hash || "#/";
  if (getInventory().length === 0 && hash !== "#/bowls") {
    go("#/bowls");
    return;
  }
  if (hash === "#/bowls") {
    renderMyBowls(app, () => go("#/"));
  } else if (hash === "#/favorites") {
    renderFavorites(app, play);
  } else {
    renderBrowseBuild(app, play);
  }
}

window.addEventListener("hashchange", route);
route();
