# NBlood Remake — Game Design Document (GDD)

**Version:** 1.0.0
**Date:** 2026-04-13
**Status:** Draft → Under Review
**Engine:** Custom TypeScript Raycaster (Build-engine inspired)
**Platform:** Browser (HTML5/WebGL), Electron desktop build

---

## 1. Executive Summary

This project is a faithful recreation of **Blood** (Monolith Productions, 1997) as experienced through the **NBlood** source port. The goal is not to create a "similar FPS" but to replicate core gameplay, systems, feel, and content with engineering rigor. The recreation targets browser-based play via a custom raycaster engine written in TypeScript.

---

## 2. Original Game Reference

### 2.1 Game Identity
- **Title:** Blood (1997) / NBlood source port
- **Developer:** Monolith Productions (original) / Nuke.YKT (NBlood)
- **Engine:** Build Engine / EDuke32
- **Genre:** First-Person Shooter, Horror
- **Setting:** 1920s-1940s dark occult/horror, anachronistic elements
- **Protagonist:** Caleb — undead gunslinger seeking revenge against Tchernobog

### 2.2 Core Pillars
1. **Visceral Combat** — Extreme violence, varied weapons with dual fire modes
2. **Atmospheric Horror** — Dark, oppressive environments with horror references
3. **Exploration & Secrets** — Non-linear levels with secrets and super-secrets
4. **Dark Humor** — Protagonist quips, cultural references, absurd violence

---

## 3. Weapons System (10 Weapons + 3 Dynamite Variants)

### 3.1 Weapon Slot 1: Pitchfork
- **Type:** Melee (always available, no ammo)
- **Primary:** Single stab (4 damage)
- **Alt-Fire:** None (unique — only weapon without alt-fire)
- **Notes:** Effective against zombies, rats, bats

### 3.2 Weapon Slot 2: Flare Gun
- **Type:** Projectile pistol
- **Ammo:** Flares
- **Primary:** Single flare, embeds in target, burns over time
- **Alt-Fire:** Starburst of flares, explode on contact
- **Special:** Burning enemies run at player screaming; water extinguishes

### 3.3 Weapon Slot 3: Sawed-Off Shotgun
- **Type:** Hitscan shotgun
- **Ammo:** Shotgun shells
- **Primary:** Single barrel (powerful close range)
- **Alt-Fire:** Both barrels (2x damage, 2x ammo, reload delay)
- **Notes:** Cultist weapon of choice; reload animation between shots

### 3.4 Weapon Slot 4: Tommy Gun
- **Type:** Automatic hitscan
- **Ammo:** Bullets / Bullet drums
- **Primary:** High rate of fire
- **Alt-Fire:** Wide horizontal spread across screen width
- **Notes:** Fanatics use and drop this weapon

### 3.5 Weapon Slot 5: Napalm Launcher
- **Type:** Explosive projectile
- **Ammo:** Gasoline cans
- **Primary:** Single fireball, high velocity
- **Alt-Fire:** Lobs arc fireball that bursts into bouncing sub-fireballs (massive ammo use)
- **Notes:** Caution in tight spaces; available in E1M1 super-secret

### 3.6 Weapon Slot 6: Dynamite Bundle (3 variants)
#### 6a. Standard Dynamite
- **Primary:** Throw, explodes on impact (variable distance by hold time)
- **Alt-Fire:** Drop at feet as timed bomb
- **Danger:** Holding too long causes self-damage

#### 6b. Proximity Detonator
- **Primary:** Throw proximity mine (beep when set)
- **Alt-Fire:** Drop at feet
- **Danger:** Triggers on any movement, including player

#### 6c. Remote Detonator
- **Primary:** Throw then switch to remote trigger
- **Alt-Fire:** Drop at feet / hide remote for another throw
- **Notes:** Can bounce off corners; trigger detonates all placed

### 3.7 Weapon Slot 7: Aerosol Can (Spray Can)
- **Type:** Flamethrower
- **Ammo:** Aerosol cans (per-unit)
- **Primary:** Short-range flame stream, sets targets on fire
- **Alt-Fire:** Throw as molotov cocktail (splash fire damage)

### 3.8 Weapon Slot 8: Tesla Cannon
- **Type:** Electric beam/projectile
- **Ammo:** Tesla charges
- **Primary:** Electric bolt, stuns target
- **Alt-Fire:** Charged massive ball, AOE damage
- **Notes:** Ineffective vs Zealots; doesn't work in water; Plasma Pak adds akimbo

### 3.9 Weapon Slot 9: Life Leech
- **Type:** Magic artifact
- **Ammo:** Trapped Souls (blue orbs)
- **Primary:** Stream of magic, drains life to player (vampire effect)
- **Alt-Fire:** Deploy as stationary sentry turret (can be retrieved)
- **Notes:** When empty, drains player health for ammo; victims melt

### 3.10 Weapon Slot 0: Voodoo Doll
- **Type:** Magic weapon
- **Ammo:** Voodoo dolls (per-unit)
- **Primary:** Stab doll with needle, damages target (self-damage if no target!)
- **Alt-Fire:** Wave hand, uses all remaining power on target
- **Notes:** Unlimited range, ignores armor, victims melt; excellent sniper

### 3.11 Guns Akimbo
- **Power-up** that doubles single-hand weapons (Flare Gun, Shotgun, Tommy Gun, Napalm Launcher, Tesla Cannon in PP)
- Doubles firepower and ammo consumption
- Time-limited

---

## 4. Enemy Roster

### 4.1 Nuisance Enemies
| Enemy | HP | Behavior | Notes |
|-------|-----|---------|-------|
| Bat | Very Low | Swarm, swoop, distract | Weakest enemy |
| Rat | Low | Swarm, low to ground | Hard to aim at, painful |
| Spider (Green/Red) | Low | Swarm, obscure vision (red=more damage) | Annoying in groups |
| Bone Eel | Low | Underwater, fast | Water-only |
| Hand | Low | Grabs throat, must shake off | Choking damage over time |

### 4.2 Main Enemies
| Enemy | Weapon | Behavior | Notes |
|-------|--------|---------|-------|
| Cultist | Shotgun | Hitscan, takes cover, dodges | Primary enemy, speaks in Cultist language |
| Fanatic | Tommy Gun | Hitscan, aggressive | Drops Tommy Gun/ammo |
| Axe Zombie | Axe (melee) | Relentless pursuit, can hide underground | Must decapitate to kill; resurrects otherwise |
| Bloated Butcher | Cleaver + vomit | Charges, projectile vomit | Tanky, vomit is ranged |
| Hell Hound | Fire breath | Fast, low fire attack | Weak to Tesla; fire breath is low |
| Gargoyle (Flesh) | Claws/dive | Flying, swooping attacks | Can carry player |
| Stone Gargoyle | Claws/dive | Flying, tougher, becomes statue | Much tankier than flesh |
| Gill Beast | Claws | Underwater ambush | Primarily water areas |
| Phantasm | Scythe | Floating, only vulnerable when attacking | Grim reaper appearance |

### 4.3 Plasma Pak Enemies
| Enemy | Notes |
|-------|-------|
| Zealot | Tesla-immune cultist variant |
| Acolyte (Apprentice) | Magic-using cultist |
| Priest | Powerful magic cultist |
| Mini Caleb | Small clone of player |
| Chrysalid Pod | Spawns enemies |
| Beast | Final boss of PP episode |

### 4.4 Bosses
| Boss | Episode | Notes |
|------|---------|-------|
| Cheogh | E1 | Gargoyle boss, guards Ophelia |
| Shial | E2 | Mother Spider, crushable |
| Cerberus | E3 | Two-headed hellhound |
| Tchernobog | E4 | Final boss, dark god |
| Beast | E5 (PP) | Plasma Pak boss |

---

## 5. Episodes & Levels

### Episode 1: The Way of All Flesh
| Level | Name | Theme |
|-------|------|-------|
| E1M1 | Cradle to Grave | Mortuary/cemetery |
| E1M2 | Wrong Side of the Tracks | Train station |
| E1M3 | Phantom Express | Moving train |
| E1M4 | Dark Carnival | Carnival/funhouse |
| E1M5 | Hallowed Grounds | Church grounds |
| E1M6 | The Great Temple | Ancient temple |
| E1M7 | Altar of Stone | Boss arena — Cheogh |
| E1M8 | House of Horrors | Secret level |

### Episode 2: Even Death May Die
| Level | Name | Theme |
|-------|------|-------|
| E2M1 | Shipwrecked | Icebound ship |
| E2M2 | The Lumber Mill | Mill/processing |
| E2M3 | Rest for the Wicked | Caves |
| E2M4 | The Overlooked Hotel | Haunted hotel (The Shining ref) |
| E2M5 | The Haunting | Haunted house |
| E2M6 | The Cold Rush | Mine/ice caverns |
| E2M7 | Bowels of the Earth | Deep mines |
| E2M8 | The Lair of Shial | Boss arena — Shial |
| E2M9 | Thin Ice | Secret level |

### Episode 3: Farewell to Arms
| Level | Name | Theme |
|-------|------|-------|
| E3M1 | Ghost Town | Abandoned town |
| E3M2 | The Siege | Military/siege |
| E3M3 | Raw Sewage | Sewers |
| E3M4 | The Sick Ward | Hospital |
| E3M5 | Spare Parts | Factory |
| E3M6 | Graveyard Shift | Graveyard/crypt |
| E3M7 | Bobby Joe | Arena |
| E3M8 | Catacombs | Boss arena — Cerberus |
| E3M9 | Thin Ice (alt) | Secret level |

### Episode 4: Dead Reckoning
| Level | Name | Theme |
|-------|------|-------|
| E4M1 | Butchery Loves Company | Butchery |
| E4M2 | Breeding Grounds | Organic horror |
| E4M3 | Charnel House | Charnel house |
| E4M4 | Crystal Lake | Lake (Friday 13th ref) |
| E4M5 | Fire and Brimstone | Hellscape |
| E4M6 | The Ganglion Depths | Organic tunnels |
| E4M7 | In The Flesh | Inside a body |
| E4M8 | The Hall of the Epiphany | Final boss — Tchernobog |
| E4M9 | Mall of the Dead | Secret level (Dawn of the Dead ref) |

### Episode 5: Post Mortem (Plasma Pak)
| Level | Name |
|-------|------|
| E5M1-E5M8 | Additional PP levels |
| E5M9 | Secret level |

### Cryptic Passage (Expansion by Sunstorm)
- CP01-CP09: Separate expansion levels

---

## 6. Items & Power-ups

### 6.1 Health Items
| Item | Heal | Max | Notes |
|------|------|-----|-------|
| Life Essence | 20 | 100 | Dropped by enemies |
| Medicine Pouch | 50 | 100 | Expansion maps |
| Life Seed | 100 | 200 | Overheals |
| Doctor's Bag | Variable | 100 | Inventory, reusable |

### 6.2 Armor
| Armor | Points | Protection |
|-------|--------|-----------|
| Body Armor | 100 | Firearms/bullets |
| Fire Armor | 100 | Explosions/fire |
| Spirit Armor | 100 | Magic/spiritual |
| Basic Armor | 50 each | All three types |
| Super Armor | 200 each | All three types |

### 6.3 Inventory Items
- **Doctor's Bag** — Portable healing
- **Beast Vision** — Lights up enemies in dark areas
- **Diving Suit** — Underwater breathing
- **Jump Boots** — Higher/farther jumps
- **Crystal Ball** — See through other players' eyes (Bloodbath)

### 6.4 Power-ups (Found/Pickup)
- **Cloak of Invisibility** — Invisible to enemies
- **Reflective Shots** — Reflects physical attacks
- **Death Mask** — Temporary invulnerability
- **Guns Akimbo** — Dual-wield single-hand weapons

---

## 7. Key Systems

### 7.1 Key/Lock System
- Skull Key, Eye Key, Fire Key, Dagger Key, Spider Key, Moon Key
- Up to 6 keys per level

### 7.2 Difficulty Levels
1. **Still Kicking** (Easy)
2. **Pink on the Inside** (Normal)
3. **Lightly Broiled** (Hard)
4. **Well Done** (Very Hard)
5. **Extra Crispy** (Nightmare)

### 7.3 Multiplayer Modes
- **Bloodbath** — Deathmatch with frag/time limits, "The Voice" commentary
- **Cooperative** — Campaign co-op, up to 8 players
- Weapon/power-up respawn configuration
- Dedicated multiplayer maps

### 7.4 Secrets & Super Secrets
- Hidden areas with bonuses
- Super Secrets — Nearly impossible to find, major rewards
- Secret level exits

---

## 8. HUD Elements
- **Health** counter (numerical + icon)
- **Armor** indicators (Body/Fire/Spirit with values)
- **Ammo** counter (current weapon)
- **Weapon icon** (current selected)
- **Keys** collected (displayed as icons)
- **Inventory** bar (usable items)
- **Kill/Secret** counters (level stats)
- **Crosshair** (configurable)
- **Damage indicators** (screen tint/flash)
- **Pickup messages** (text overlay)
- **Underwater/drowning** indicator

---

## 9. Menu System

### 9.1 Main Menu
- New Game → Episode Selection → Difficulty Selection
- Continue / Load Game
- Options → (submenu tree)
- Multiplayer → Host/Join
- Help
- Credits
- Quit

### 9.2 Options Submenus
- **Sound** — SFX Volume, Music Volume, CD Audio toggle, Sound quality
- **Video** — Resolution, Fullscreen, Brightness/Gamma, Screen size, Renderer (Software/OpenGL)
- **Controls** — Key bindings, Mouse sensitivity, Invert, Controller
- **Game** — Difficulty, Crosshair style, Auto-aim, Auto-run, Messages

### 9.3 In-Game Menu (ESC)
- Resume
- Save Game
- Load Game
- Options
- New Game
- Quit to Menu
- Quit to Desktop

### 9.4 Level End Screen
- Kill percentage
- Secret percentage
- Time taken
- Par time comparison

---

## 10. Audio Design

### 10.1 Sound Effects
- Per-weapon fire/alt-fire/reload sounds
- Enemy-specific sounds (idle, alert, attack, pain, death, burning)
- Caleb voice lines (quips, taunts, damage reactions, death)
- Cultist language dialogue
- Environmental (water, lava, wind, doors, switches, explosions)
- Pickup sounds (weapons, ammo, health, armor, keys, items)
- UI sounds (menu navigation, selection)

### 10.2 Music
- MIDI/OPL3 FM synthesis music (per-level tracks)
- Redbook CD audio support (optional)
- Dynamic volume/mixing

---

## 11. Technical Requirements

### 11.1 Rendering
- 2.5D raycasting engine (Build-engine style)
- Sprite-based enemies and objects
- Sector/wall-based level geometry
- Multiple height floors/ceilings
- Dynamic lighting
- Parallax sky rendering
- Underwater rendering with color tint
- Screen effects (damage flash, pickup flash, underwater blue)

### 11.2 Physics
- Gravity, jumping, falling damage
- Projectile physics (arc for dynamite, straight for bullets)
- Explosion knockback
- Water buoyancy and swimming
- Moving sectors (doors, platforms, trains)

### 11.3 Save/Load
- Named save slots
- Full game state serialization
- Quick save / Quick load
- Auto-save on level transition

### 11.4 Input
- Keyboard + Mouse (primary)
- Gamepad support
- Rebindable keys
- Mouse look (mouselook toggle, invert, sensitivity)
- Auto-aim option
