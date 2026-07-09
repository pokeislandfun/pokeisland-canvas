# Changelog

All notable changes to `pokeisland-canvas` (browser client) are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]
### Added
- Screenshot placeholders in `docs/` for pre-launch captures.

## [0.5.0]
### Added
- Login streak calendar: 7-day reward track on daily login (Day 7 = Ultra Ball), chain resets on a missed day, 🔥N streak chip on the island daily FAB.
- Demo / attract mode (`?demo=1`): hands-off battle loop for kiosks and presentations — seeded guest roster, forced guest session, persistent "DEMO — auto-playing" badge.
### Changed
- Daily screen reworked around the streak strip; flat login reward replaced by the calendar track (server-authoritative for wallet accounts).

## [0.4.0] - 2026-07-06
### Added
- Lazy-loaded feature scenes wired from island buildings (summon, dex, dungeon, arena).
- Guest-first boot: playable in seconds with no wallet.
### Changed
- Sprites moved to self-hosted / CDN-mirrored assets to remove third-party rate-limit dependency.

## [0.3.0] - 2026-06-15
### Added
- Island home scene with walkable trainer and roaming owned mons (capped at 20 visible).
- Summon Lab ceremony: ball wobble, ray wheel, star-stamp reveal, screen shake on ★5.

## [0.1.0] - 2026-05-28
### Added
- Initial Vite + TypeScript client scaffold and DOM pixel-world render loop.
