<div align="center">

# 🎨 pokeisland-canvas

### The POKEISLAND browser client — a floating pixel island you play in seconds

*No download. No signup. The island is the menu.*

[![Framework](https://img.shields.io/badge/build-Vite%20%2B%20TypeScript-646CFF?logo=vite&logoColor=white)](https://vitejs.dev)
[![Render](https://img.shields.io/badge/render-DOM%20pixel%20world-EC4899)](#)
[![Chain](https://img.shields.io/badge/chain-Solana-14F195?logo=solana&logoColor=white)](https://solana.com)
[![Play](https://img.shields.io/badge/play-pokeisland.fun-0EA5E9)](https://pokeisland.fun)

</div>

---

## What is `pokeisland-canvas`

The playable client for POKEISLAND. A DOM-rendered pixel world that loads in a browser tab in seconds, no wallet required. It renders the floating island, the gacha ceremony, dungeon and arena battles, and build mode, and it runs the seeded battle engine locally before submitting an action log to the gateway for verification.

Ten seconds from a link to playing. That time-to-play is the whole funnel.

## Screens

| Screen | Role |
|--------|------|
| **The Island** (home) | The main menu. A walkable trainer; buildings open features; owned mons roam. |
| **Summon Lab** | Gacha ceremony with posted odds and a live pity meter. |
| **Arena** | Ladder, defense editor, 3 matchmaker opponents, live pool + verify-wallet link. |
| **Battle** | ATB turn strip, type-colored skills, crits, SUPER! callouts. |
| **Dex** (Poké Center) | 649-species library with rarity filters and silhouette unknowns. |

## The island is the menu

```
   ~ clouds ~            ☀
  ┌─────────────────────────┐
  │  🏰 gate   🌳   🏠      │   tap to walk
  │ 🔬 lab   trainer  🏛️ dex │   tap a building to enter
  │   🌊 waterfall  mons roam │
  └─────────────────────────┘
   ~ sky ~
```

Buildings are the navigation. There is no separate menu chrome. Walking the island is browsing the game.

## Quick Start

```bash
git clone https://github.com/pokeislandfun/pokeisland-canvas
cd pokeisland-canvas
npm install

npm run dev       # local dev server (Vite)
npm run build     # production build to dist/
npm run preview   # preview the production build
```

Configure the API base in `.env`:

```
VITE_API_BASE=https://pokeisland.fun/api
```

## Architecture notes

- **Rendering:** DOM/pixel world, no heavy game engine dependency. Sprites are self-hosted / CDN-mirrored so there is no runtime dependency on third-party rate limits.
- **Battle engine:** imported from `pokeisland-engine`, run locally for responsiveness, then the action log is submitted to `pokeisland-gateway` for replay verification.
- **State:** the client renders server-held state (pity, coins, ranks). It never decides gacha or payouts.
- **Debug hooks** are stripped from production builds.

## Screenshots

> _Placeholders — drop real captures here before launch._

| | |
|---|---|
| `docs/shot-island.png` | `docs/shot-summon.png` |
| `docs/shot-arena.png` | `docs/shot-battle.png` |

## Reference Links

| Resource | URL |
|----------|-----|
| Play | https://pokeisland.fun |
| API | https://github.com/pokeislandfun (`pokeisland-gateway`) |
| X | https://x.com/playpokeisland |
| Telegram | https://t.me/pokeisland |

---

<div align="center">
<sub>
`$ISLAND` is a utility token for the POKEISLAND game. It is not an investment contract, security, or claim on revenue. In-game collectibles have no guaranteed monetary value and cannot be redeemed. POKEISLAND is a fan-built game using community data APIs and is not affiliated with any third-party IP holder. Nothing here is financial advice. Play responsibly.
</sub>
</div>
