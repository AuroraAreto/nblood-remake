# NBlood Remake

A faithful browser-based recreation of **Blood** (1997) / **NBlood** source port, built with TypeScript and HTML5 Canvas.

## 🎮 About

This project recreates the classic Build engine FPS **Blood** by Monolith Productions, as faithfully experienced through the NBlood source port. Every weapon, enemy, AI behavior, level flow, menu, HUD element, and interaction is being systematically replicated.

## 🏗️ Tech Stack

- **Language:** TypeScript 5.x
- **Rendering:** HTML5 Canvas 2D (raycasting engine)
- **Audio:** Web Audio API
- **Build:** Vite
- **Testing:** Vitest + Playwright

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Build for production
npm run build
```

## 📁 Project Structure

```
src/
├── engine/        # Core engine (game loop, ECS, events, assets)
├── renderer/      # 2.5D raycaster, sprites, effects
├── physics/       # Collision, projectiles, movement
├── audio/         # Sound manager, music, positional audio
├── input/         # Keyboard, mouse, gamepad, action mapping
├── game/
│   ├── weapons/   # All 10 weapons + variants
│   ├── enemies/   # All enemy types + bosses
│   ├── ai/        # AI behaviors (patrol, chase, cover, etc.)
│   ├── levels/    # Level data, loader, sectors
│   ├── hud/       # HUD rendering
│   ├── menu/      # Menu system (main, pause, options)
│   ├── inventory/ # Items and power-ups
│   ├── powerups/  # Power-up system
│   └── multiplayer/ # Networking, lobby, game modes
├── save/          # Save/load system
├── net/           # WebSocket/WebRTC networking
└── utils/         # Math, random, debug, timer
```

## 📋 Project Management

- **[GitHub Project Board](../../projects)** — Issues, milestones, sprints
- **[Game Design Document](docs/design/GAME_DESIGN_DOCUMENT.md)**
- **[Technical Design](docs/design/TECHNICAL_DESIGN.md)**
- **[Project Plan](docs/design/PROJECT_PLAN.md)**
- **[Changelog](CHANGELOG.md)**

## 🔫 Feature Checklist

### Weapons (10 + 3 variants)
- [ ] Pitchfork
- [ ] Flare Gun (primary + starburst alt)
- [ ] Sawed-Off Shotgun (single + double barrel)
- [ ] Tommy Gun (rapid + spread)
- [ ] Napalm Launcher (fireball + cluster)
- [ ] Dynamite Bundle (throw + timed)
- [ ] Proximity Detonator
- [ ] Remote Detonator
- [ ] Aerosol Can (flame + molotov)
- [ ] Tesla Cannon (bolt + charged)
- [ ] Life Leech (drain + sentry)
- [ ] Voodoo Doll (stab + drain-all)
- [ ] Guns Akimbo power-up

### Enemies
- [ ] Nuisance: Bat, Rat, Spider, Bone Eel, Hand
- [ ] Cabal: Cultist, Fanatic, Zealot, Acolyte, Priest
- [ ] Undead: Axe Zombie, Bloated Butcher
- [ ] Creatures: Hell Hound, Gargoyle, Stone Gargoyle, Gill Beast, Phantasm
- [ ] Bosses: Cheogh, Shial, Cerberus, Tchernobog, Beast

### Episodes
- [ ] E1: The Way of All Flesh (8 levels)
- [ ] E2: Even Death May Die (9 levels)
- [ ] E3: Farewell to Arms (9 levels)
- [ ] E4: Dead Reckoning (9 levels)
- [ ] E5: Post Mortem — Plasma Pak (9 levels)
- [ ] Cryptic Passage (10 levels)

### Systems
- [ ] Menu system (main, options, save/load)
- [ ] HUD (health, armor, ammo, keys, inventory)
- [ ] Save/Load (named slots, quicksave, autosave)
- [ ] Multiplayer (Bloodbath DM, Co-op)
- [ ] Audio (SFX, music, voice, positional)
- [ ] Difficulty settings (5 levels)
- [ ] Secrets & Super Secrets
- [ ] Key/Lock system (6 key types)

## 📄 License

Educational/research project. Blood™ is a trademark of its respective owners.

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.
