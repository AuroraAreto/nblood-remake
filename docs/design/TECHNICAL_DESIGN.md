# NBlood Remake — Technical Design Document (TDD)

**Version:** 1.0.0
**Date:** 2026-04-13

---

## 1. Architecture Overview

```
┌─────────────────────────────────────────────┐
│                   Game Loop                  │
│  (fixed timestep update + variable render)   │
├──────────┬──────────┬──────────┬────────────┤
│  Input   │  Update  │  Render  │   Audio    │
│ Manager  │  Phase   │  Phase   │  Engine    │
├──────────┴──────────┴──────────┴────────────┤
│              Core Engine Layer               │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌──────┐ │
│  │Renderer│ │Physics │ │  Map   │ │Entity│ │
│  │(2.5D)  │ │ Engine │ │ Loader │ │System│ │
│  └────────┘ └────────┘ └────────┘ └──────┘ │
├─────────────────────────────────────────────┤
│              Game Logic Layer                │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌──────┐ │
│  │Weapons │ │Enemies │ │ Items  │ │  AI  │ │
│  │ System │ │ System │ │& Inv.  │ │Engine│ │
│  └────────┘ └────────┘ └────────┘ └──────┘ │
├─────────────────────────────────────────────┤
│              UI / State Layer                │
│  ┌────────┐ ┌────────┐ ┌────────┐ ┌──────┐ │
│  │  HUD   │ │  Menu  │ │ Save/  │ │Multi │ │
│  │Renderer│ │ System │ │ Load   │ │player│ │
│  └────────┘ └────────┘ └────────┘ └──────┘ │
└─────────────────────────────────────────────┘
```

## 2. Technology Stack

| Component | Technology | Rationale |
|-----------|-----------|-----------|
| Language | TypeScript 5.x | Type safety, tooling, browser-native |
| Rendering | HTML5 Canvas 2D + WebGL fallback | Authentic raycasting; WebGL for perf |
| Audio | Web Audio API | Low-latency, mixing, positional audio |
| Build | Vite | Fast HMR, TS support, bundling |
| Testing | Vitest + Playwright | Unit + visual/E2E testing |
| State | Custom ECS-lite | Entity-Component for game objects |
| Networking | WebSocket + WebRTC | Multiplayer (server-authoritative) |
| Packaging | Electron (optional) | Desktop distribution |

## 3. Module Breakdown

### 3.1 Engine Core (`src/engine/`)
- **GameLoop** — Fixed timestep (35 ticks/sec like Build), variable render
- **EntityManager** — Lightweight ECS: entities have components, systems process them
- **EventBus** — Decoupled inter-system communication
- **AssetLoader** — Sprite sheets, sound files, map data, fonts
- **Config** — Game settings, key bindings, video/audio options

### 3.2 Renderer (`src/renderer/`)
- **Raycaster** — Wall rendering via DDA algorithm
- **SpriteRenderer** — Sorted billboard sprites for entities
- **FloorCaster** — Textured floor/ceiling rendering
- **SkyRenderer** — Parallax sky background
- **ScreenEffects** — Damage flash, pickup glow, underwater tint, death fade
- **MinimapRenderer** — Automap/minimap overlay

### 3.3 Physics (`src/physics/`)
- **CollisionDetector** — Wall/entity collision (AABB + sector-based)
- **ProjectilePhysics** — Ballistic arcs, hitscan rays, splash damage
- **MovementSystem** — Gravity, jumping, swimming, crouching
- **TriggerSystem** — Switches, doors, elevators, traps, moving sectors

### 3.4 Audio (`src/audio/`)
- **SoundManager** — Play/stop/loop, channel management
- **MusicPlayer** — MIDI-like playback, track switching per level
- **PositionalAudio** — Distance-based attenuation, stereo panning
- **VoiceManager** — Caleb quips, enemy vocalizations, "The Voice" (Bloodbath)

### 3.5 Input (`src/input/`)
- **KeyboardManager** — Key state tracking, rebindable actions
- **MouseManager** — Look, aim, sensitivity, invert, pointer lock
- **GamepadManager** — Controller support, deadzone, mapping
- **ActionMap** — Abstract action layer (MOVE_FORWARD, FIRE, etc.)

### 3.6 Game Systems (`src/game/`)

#### Weapons (`src/game/weapons/`)
Each weapon is a class implementing `IWeapon`:
```typescript
interface IWeapon {
  slot: number;
  name: string;
  ammoType: AmmoType | null;
  ammoCurrent: number;
  ammoMax: number;
  primaryFire(state: GameState): void;
  altFire?(state: GameState): void;
  reload?(): void;
  canFire(): boolean;
  getSprite(): SpriteFrame;
  update(dt: number): void;
}
```

#### Enemies (`src/game/enemies/`)
Each enemy type extends `BaseEnemy`:
- State machine: IDLE → ALERT → CHASE → ATTACK → PAIN → DEATH
- Per-type AI behaviors (see AI section)
- Sprite animation frames per state
- Sound cues per state transition

#### AI (`src/game/ai/`)
- **PatrolBehavior** — Waypoint following
- **ChaseBehavior** — Pathfinding to player
- **AttackBehavior** — Range/melee decision, fire patterns
- **CoverBehavior** — Seek cover objects (cultist-specific)
- **AmbushBehavior** — Hide until triggered (zombies in ground)
- **SwarmBehavior** — Group movement for nuisance enemies
- **FlyingBehavior** — 3D movement for gargoyles, phantasms, bats
- **BossBehavior** — Per-boss scripted phases

#### Levels (`src/game/levels/`)
- **MapLoader** — Parse level data format
- **SectorManager** — Sector geometry, tags, triggers
- **DoorSystem** — Keyed doors, combination locks, secret doors
- **TrapSystem** — Crushing blocks, explosive barrels, lava
- **SecretTracker** — Count and flag secrets/super-secrets

#### HUD (`src/game/hud/`)
- **HUDRenderer** — Draw all HUD elements
- **StatusBar** — Health, armor (3 types), ammo, weapon
- **KeyDisplay** — Collected keys
- **InventoryBar** — Usable items
- **MessageLog** — Pickup and event messages
- **Crosshair** — Configurable style

#### Menu (`src/game/menu/`)
- **MenuSystem** — Stack-based menu navigation
- **MainMenu** — Title screen with options
- **EpisodeSelect** — Episode and difficulty pickers
- **OptionsMenu** — Sound, Video, Controls, Game submenus
- **PauseMenu** — In-game ESC menu
- **SaveLoadMenu** — Save slot management
- **LevelEndScreen** — Stats display
- **MultiplayerMenu** — Host/Join/Settings

#### Inventory (`src/game/inventory/`)
- **InventoryManager** — Item storage, use, cycle
- **DoctorsBag**, **BeastVision**, **DivingSuit**, **JumpBoots**, **CrystalBall**

#### Multiplayer (`src/game/multiplayer/`)
- **NetworkManager** — WebSocket connection management
- **SyncSystem** — State synchronization (inputs + snapshots)
- **LobbySystem** — Host/join, player list, map/mode selection
- **BloodbathMode** — DM scoring, frag limit, time limit
- **CoopMode** — Shared campaign progress
- **VoiceAnnouncer** — "The Voice" commentary on frags

### 3.7 Save System (`src/save/`)
- **SaveManager** — Serialize/deserialize full game state
- **SaveSlot** — Named slots with metadata (level, time, screenshot)
- **QuickSave** — F6/F9 quick save/load
- **AutoSave** — On level transitions
- **Storage** — IndexedDB for browser, filesystem for Electron

### 3.8 Utilities (`src/utils/`)
- **MathUtils** — Angle, vector, interpolation helpers
- **Random** — Seeded PRNG for deterministic gameplay
- **Timer** — Frame-independent timing
- **Debug** — FPS counter, entity inspector, noclip, god mode

## 4. Data Formats

### 4.1 Level Format
JSON-based level data:
```json
{
  "name": "E1M1: Cradle to Grave",
  "episode": 1, "map": 1,
  "parTime": 120,
  "music": "track02",
  "sectors": [...],
  "walls": [...],
  "sprites": [...],
  "triggers": [...],
  "keys": ["skull", "eye"],
  "secrets": [...],
  "superSecrets": [...]
}
```

### 4.2 Sprite Sheet Format
```json
{
  "name": "cultist",
  "frameWidth": 64, "frameHeight": 64,
  "animations": {
    "idle": { "frames": [0,1,2,3], "fps": 4, "loop": true },
    "walk": { "frames": [4,5,6,7,8,9], "fps": 8, "loop": true },
    "attack": { "frames": [10,11,12], "fps": 12, "loop": false },
    "pain": { "frames": [13], "fps": 1, "loop": false },
    "death": { "frames": [14,15,16,17,18], "fps": 10, "loop": false }
  },
  "angles": 8
}
```

## 5. Performance Targets

| Metric | Target |
|--------|--------|
| Frame Rate | 60 FPS stable (30 FPS min on low-end) |
| Input Latency | < 16ms |
| Load Time | < 3s per level |
| Memory | < 256MB |
| Game Tick Rate | 35 Hz (Build engine standard) |

## 6. Browser Compatibility

| Browser | Support |
|---------|---------|
| Chrome 90+ | Full |
| Firefox 90+ | Full |
| Safari 15+ | Full (with fallbacks) |
| Edge 90+ | Full |

## 7. Build & Deploy Pipeline

```
TypeScript → Vite Build → Static Bundle → Deploy
                ↓
         Dev Server (HMR) → Browser Testing
                ↓
         Vitest → Unit/Integration Tests
                ↓
         Playwright → Visual/E2E Tests
```
