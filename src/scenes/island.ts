/**
 * island.ts — the home scene. The floating island IS the main menu.
 *
 * Renders a walkable trainer over a pixel island (waterfall, clouds, day
 * ambience) with owned mons roaming it. Tapping a building lazy-loads its
 * feature scene. This file is a skeleton showing the wiring, not the full
 * render loop.
 */

import type { PokeIslandClient } from "@pokeisland/sdk";

type SceneLoader = () => Promise<unknown>;

export interface IslandConfig {
  client: PokeIslandClient;
  buildings: {
    summonLab: SceneLoader;
    pokeCenter: SceneLoader;
    dungeonGate: SceneLoader;
    arenaGate: SceneLoader;
  };
  onError: (err: unknown) => void;
}

/** Owned species roam the island, capped at 20 visible with rotation. */
const MAX_VISIBLE_ROAMERS = 20;

export function mountIsland(root: HTMLElement, cfg: IslandConfig): void {
  root.classList.add("island-scene");
  root.innerHTML = `
    <div class="hud" data-role="hud"></div>
    <div class="sky">
      <div class="clouds"></div>
      <div class="island" data-role="island">
        <button class="building" data-building="summonLab">🔬 Summon Lab</button>
        <button class="building" data-building="pokeCenter">🏛️ Poké Center</button>
        <button class="building" data-building="dungeonGate">🏰 Dungeon</button>
        <button class="building" data-building="arenaGate">⚔️ Arena</button>
        <div class="waterfall"></div>
        <div class="roamers" data-role="roamers"></div>
      </div>
    </div>
  `;

  // Each building opens its feature. Buildings are the navigation.
  root.querySelectorAll<HTMLButtonElement>(".building").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const key = btn.dataset.building as keyof IslandConfig["buildings"];
      try {
        await cfg.buildings[key]();
      } catch (err) {
        cfg.onError(err);
      }
    });
  });

  void hydrate(root, cfg);
}

/** Pull the player's collection and spawn a rotating subset as roamers. */
async function hydrate(root: HTMLElement, cfg: IslandConfig): Promise<void> {
  try {
    const dex = await cfg.client.gacha.dex();
    const hud = root.querySelector('[data-role="hud"]');
    if (hud) hud.textContent = `Dex ${dex.owned}/${dex.total}`;

    // Real implementation rotates through owned mons; here we just cap.
    const roamers = root.querySelector('[data-role="roamers"]');
    if (roamers) {
      roamers.setAttribute("data-cap", String(MAX_VISIBLE_ROAMERS));
    }
  } catch (err) {
    cfg.onError(err);
  }
}
