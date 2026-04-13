/**
 * Level data types and structures.
 */

export interface Sector {
  id: number;
  floorHeight: number;
  ceilingHeight: number;
  floorTexture: number;
  ceilingTexture: number;
  wallStartIndex: number;
  wallCount: number;
  tag: number;
  type: SectorType;
}

export enum SectorType {
  NORMAL = 0,
  DOOR = 1,
  ELEVATOR = 2,
  WATER = 3,
  LAVA = 4,
  TRIGGER = 5,
  SECRET = 6,
}

export interface Wall {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  texture: number;
  nextSector: number; // -1 if solid
  flags: number;
}

export interface SpriteEntity {
  id: number;
  x: number;
  y: number;
  z: number;
  type: EntityType;
  angle: number;
  health: number;
  color?: string;
  update?: (dt: number) => void;
}

export enum EntityType {
  // Enemies
  CULTIST = 100,
  FANATIC = 101,
  ZOMBIE = 102,
  BLOATED_BUTCHER = 103,
  HELL_HOUND = 104,
  GARGOYLE = 105,
  STONE_GARGOYLE = 106,
  GILL_BEAST = 107,
  PHANTASM = 108,
  BAT = 109,
  RAT = 110,
  SPIDER = 111,
  BONE_EEL = 112,
  HAND = 113,
  
  // Bosses
  CHEOGH = 200,
  SHIAL = 201,
  CERBERUS = 202,
  TCHERNOBOG = 203,
  
  // Weapons
  WEAPON_FLARE_GUN = 300,
  WEAPON_SHOTGUN = 301,
  WEAPON_TOMMY_GUN = 302,
  WEAPON_NAPALM = 303,
  WEAPON_DYNAMITE = 304,
  WEAPON_SPRAY_CAN = 305,
  WEAPON_TESLA = 306,
  WEAPON_LIFE_LEECH = 307,
  WEAPON_VOODOO_DOLL = 308,
  
  // Ammo
  AMMO_FLARES = 400,
  AMMO_SHELLS = 401,
  AMMO_BULLETS = 402,
  AMMO_GASOLINE = 403,
  AMMO_DYNAMITE = 404,
  AMMO_TESLA = 405,
  AMMO_TRAPPED_SOULS = 406,
  
  // Health & Armor
  LIFE_ESSENCE = 500,
  MEDICINE_POUCH = 501,
  LIFE_SEED = 502,
  DOCTORS_BAG = 503,
  BODY_ARMOR = 504,
  FIRE_ARMOR = 505,
  SPIRIT_ARMOR = 506,
  BASIC_ARMOR = 507,
  SUPER_ARMOR = 508,
  
  // Power-ups
  INVISIBILITY = 600,
  REFLECTIVE_SHOTS = 601,
  DEATH_MASK = 602,
  GUNS_AKIMBO = 603,
  BEAST_VISION = 604,
  DIVING_SUIT = 605,
  JUMP_BOOTS = 606,
  
  // Keys
  KEY_SKULL = 700,
  KEY_EYE = 701,
  KEY_FIRE = 702,
  KEY_DAGGER = 703,
  KEY_SPIDER = 704,
  KEY_MOON = 705,
  
  // Interactive
  DOOR = 800,
  SWITCH = 801,
  EXPLOSIVE_BARREL = 802,
  TELEPORTER = 803,
  EXIT = 804,
  
  // Decorative
  DECORATION = 900,
  TORCH = 901,
  CORPSE = 902,
}

export interface LevelData {
  name: string;
  episode: number;
  map: number;
  parTime: number;
  music: string;
  
  // Sector/wall based geometry (Build engine style)
  sectors: Sector[];
  walls: Wall[];
  sprites: SpriteEntity[];
  
  // Simple grid-based map (for raycaster prototype)
  grid?: number[];
  gridWidth?: number;
  gridHeight?: number;
  
  // Spawn point
  spawnX: number;
  spawnY: number;
  spawnAngle: number;
  
  // Level metadata
  keys: string[];
  secretCount: number;
  superSecretCount: number;
}
