# NBlood Remake — Project Plan & Milestones

**Version:** 1.0.0
**Date:** 2026-04-13

---

## Phase Overview

| Phase | Milestone | Target | Status |
|-------|-----------|--------|--------|
| P0 | Infrastructure & Prototyping | Week 1-2 | 🟡 In Progress |
| P1 | Core Engine | Week 3-6 | ⬜ Planned |
| P2 | Weapons & Combat | Week 7-10 | ⬜ Planned |
| P3 | Enemies & AI | Week 11-14 | ⬜ Planned |
| P4 | Levels & Progression | Week 15-18 | ⬜ Planned |
| P5 | UI/Menu/HUD/Save | Week 19-22 | ⬜ Planned |
| P6 | Audio & Polish | Week 23-26 | ⬜ Planned |
| P7 | Multiplayer | Week 27-30 | ⬜ Planned |
| P8 | Testing & Release | Week 31-34 | ⬜ Planned |

---

## P0: Infrastructure & Prototyping

### Deliverables
- [x] Game Design Document
- [x] Technical Design Document
- [x] GitHub repo with branch strategy
- [x] GitHub Project board with full issue backlog
- [ ] Vite + TypeScript project scaffold
- [ ] Basic raycaster proof of concept
- [ ] Asset pipeline (sprite loading, sound loading)
- [ ] CI/CD pipeline (build + test)
- [ ] First playable: walk around a textured room

### Acceptance Criteria
- Project builds and runs in browser
- Can render textured walls, floor, ceiling
- Player can move with WASD + mouselook
- FPS counter visible
- All tests pass in CI

---

## P1: Core Engine

### Deliverables
- [ ] Complete raycaster with textured walls/floors/ceilings
- [ ] Sprite rendering system (billboarding, depth sorting)
- [ ] Sector-based map system (doors, elevators, moving sectors)
- [ ] Collision detection (wall + entity)
- [ ] Basic physics (gravity, jumping, falling damage)
- [ ] Water/swimming mechanics
- [ ] Parallax sky rendering
- [ ] Automap system
- [ ] Screen effects framework (flash, tint, fade)

### Acceptance Criteria
- Multi-room level renders correctly
- Player navigates through doors, over platforms
- Sprites render at correct depth
- Water areas work with swimming
- 60 FPS on mid-range hardware

---

## P2: Weapons & Combat

### Deliverables
- [ ] Weapon system framework (IWeapon interface)
- [ ] All 10 weapons + 3 dynamite variants
- [ ] Primary and alt-fire for each weapon
- [ ] Weapon switching (number keys + scroll)
- [ ] Ammo system with all ammo types
- [ ] Hitscan and projectile systems
- [ ] Explosion/splash damage
- [ ] Weapon sprites and animations
- [ ] Weapon pickup system
- [ ] Guns Akimbo power-up

### Acceptance Criteria
- All weapons fire correctly with both modes
- Ammo consumption is accurate
- Weapon switching is responsive
- Explosions damage in radius
- Self-damage mechanics work (Voodoo Doll, held Dynamite)

---

## P3: Enemies & AI

### Deliverables
- [ ] Enemy base system with state machine
- [ ] All nuisance enemies (bat, rat, spider, eel, hand)
- [ ] Main enemies (cultist, fanatic, zombie, butcher, hound, gargoyle, gill beast, phantasm)
- [ ] Boss enemies (Cheogh, Shial, Cerberus, Tchernobog)
- [ ] AI behaviors (patrol, chase, cover, ambush, flying, swarm)
- [ ] Enemy-specific interactions (zombie resurrection, cultist cover)
- [ ] Enemy sounds and vocalizations
- [ ] Damage feedback (burning enemies run, zombies lose heads)
- [ ] Difficulty scaling (more HP, damage, aggression)

### Acceptance Criteria
- Each enemy type behaves correctly per reference
- Cultists take cover and dodge
- Zombies require decapitation
- Bosses have correct attack patterns
- Difficulty affects enemy stats

---

## P4: Levels & Progression

### Deliverables
- [ ] Level editor / level data format
- [ ] Episode 1 levels (E1M1-E1M8)
- [ ] Key/lock system (6 key types)
- [ ] Secret areas and super-secrets
- [ ] Level transitions and episode flow
- [ ] Traps (crushing blocks, explosive barrels, lava)
- [ ] Moving sectors (trains, platforms)
- [ ] Episode 2-4 levels
- [ ] Plasma Pak levels (E5)
- [ ] Cryptic Passage levels

### Acceptance Criteria
- Player can complete full episodes
- All secrets discoverable
- Traps function correctly
- Level end stats accurate
- Par times set

---

## P5: UI / Menu / HUD / Save

### Deliverables
- [ ] Main menu with all options
- [ ] Episode/difficulty selection
- [ ] Options submenus (Sound, Video, Controls, Game)
- [ ] Full HUD implementation
- [ ] Inventory system and UI
- [ ] Save/Load system with named slots
- [ ] Quick save/load
- [ ] Auto-save
- [ ] Level end screen with stats
- [ ] Key binding configuration
- [ ] Pause menu

### Acceptance Criteria
- All menu flows match NBlood
- Save/load preserves full game state
- HUD shows all relevant information
- Inventory items usable
- Settings persist across sessions

---

## P6: Audio & Polish

### Deliverables
- [ ] All weapon sounds
- [ ] All enemy sounds
- [ ] Caleb voice lines
- [ ] Cultist language audio
- [ ] Level music tracks
- [ ] Environmental sounds
- [ ] UI sounds
- [ ] Positional audio (stereo panning, distance)
- [ ] Screen effects polish
- [ ] Visual feedback (blood, gibs, fire, explosions)
- [ ] Performance optimization

### Acceptance Criteria
- Audio matches NBlood reference
- No audio glitches or cuts
- Positional audio works correctly
- Visual effects enhance gameplay
- Stable 60 FPS

---

## P7: Multiplayer

### Deliverables
- [ ] WebSocket networking layer
- [ ] Lobby system (host/join)
- [ ] Bloodbath deathmatch mode
- [ ] Cooperative campaign mode
- [ ] "The Voice" frag commentary
- [ ] Multiplayer-specific maps
- [ ] Scoring and frag limit
- [ ] Player respawn logic
- [ ] Weapon/item respawn configuration
- [ ] Lag compensation

### Acceptance Criteria
- 2+ players can connect and play
- Bloodbath scoring works
- Co-op progress syncs
- < 100ms perceived latency on LAN
- Graceful disconnect handling

---

## P8: Testing & Release

### Deliverables
- [ ] Full regression test suite
- [ ] Playthrough of all episodes
- [ ] Visual comparison with NBlood screenshots
- [ ] Performance benchmarks
- [ ] Documentation (README, controls, changelog)
- [ ] Version 1.0.0 release tag
- [ ] Demo build for distribution

### Acceptance Criteria
- All episodes completable
- No game-breaking bugs
- Performance targets met
- Documentation complete
- Release artifacts published

---

## Branch Strategy

```
main ─────────────────────────────────► (releases only)
  │
  └── develop ────────────────────────► (integration branch)
        │
        ├── feature/engine-raycaster
        ├── feature/weapon-system
        ├── feature/enemy-ai
        ├── feature/level-e1m1
        ├── feature/menu-system
        ├── feature/save-load
        ├── feature/multiplayer
        ├── fix/collision-bug
        └── ...
```

- `main`: Release-only, tagged versions
- `develop`: Integration branch, CI must pass
- `feature/*`: Per-feature branches from develop
- `fix/*`: Bug fix branches
- `release/*`: Release candidates

## Commit Convention

```
<type>(<scope>): <description>

Types: feat, fix, refactor, docs, test, chore, perf, style
Scopes: engine, renderer, weapons, enemies, ai, levels, hud, menu, audio, input, save, net, build
```

Examples:
- `feat(weapons): implement flare gun primary and alt-fire`
- `fix(enemies): cultist cover-seeking not using obstacles`
- `test(weapons): add unit tests for all dynamite variants`
