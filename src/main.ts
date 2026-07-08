/**
 * main.ts — POKEISLAND client entry.
 *
 * Boots the island scene (the game's home + menu), wires the gateway client,
 * and lazy-loads feature screens when the trainer enters a building. Kept
 * intentionally light: the island is DOM/pixel, not a heavy game engine.
 */

import { PokeIslandClient } from "@pokeisland/sdk";
import { mountIsland } from "./scenes/island";

const API_BASE = import.meta.env.VITE_API_BASE ?? "https://pokeisland.fun/api";

async function boot() {
  const root = document.getElementById("island-root");
  if (!root) throw new Error("island-root mount point missing");

  const client = new PokeIslandClient({ baseUrl: API_BASE });

  // Zero-friction start: play as a guest immediately, upgrade to a wallet
  // session later only when the player wants the shop or the arena.
  await client.authGuest();

  // Buildings are the navigation. Each maps to a lazily-loaded scene.
  mountIsland(root, {
    client,
    buildings: {
      summonLab: () => import("./scenes/summon"),
      pokeCenter: () => import("./scenes/dex"),
      dungeonGate: () => import("./scenes/dungeon"),
      arenaGate: () => import("./scenes/arena"),
    },
    onError: (err) => console.error("[island]", err),
  });
}

boot().catch((err) => {
  document.body.innerHTML = `<pre style="padding:16px">Failed to load the island: ${String(err)}</pre>`;
});
