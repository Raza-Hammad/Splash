// Single source of truth for SPLASH PRO-SHOP dimensions (1 unit = 1 foot)
// Coordinate system:
//   X: West (-12.5) -> East (+12.5)  | Total Width = 25'-0"
//   Z: North (-10.0) -> South (+10.0) | Total Depth = 20'-0"
//   Y: Floor (0.0) -> Ceiling (10.0)  | Height = 10'-0"

export const SHOP = {
  width: 25,
  depth: 20,
  height: 10,
  halfW: 12.5,
  halfD: 10.0,
  wallThickness: 0.45,
  partThickness: 0.32,
  eyeHeight: 5.5, // ~5'6" (1.68m)
  playerRadius: 0.62,

  // Fitting Room (North-West interior)
  fitting: {
    eastX: -6.0,
    southZ: -4.5,
    doorZMin: -7.5,
    doorZMax: -4.85,
    doorHeight: 7.2,
  },

  // Staff Storage / Inventory Closet (North-East interior)
  storage: {
    westX: 6.0,
    southZ: -4.5,
    doorXMin: 7.0,
    doorXMax: 9.7,
    doorHeight: 7.2,
  },

  // Main Entrance (South wall, West-Center) — CLOSED glass double doors
  entrance: {
    xMin: -6.4,
    xMax: -1.8,
    height: 7.6,
  },

  // Storefront Display Window (South wall, East)
  window: {
    xMin: 0.8,
    xMax: 11.4,
    sillY: 0.85,
    topY: 7.6,
  },

  // Central Island Display Table
  island: {
    x: -0.35,
    z: -0.25,
    w: 5.0,
    d: 3.0,
  },
};

export interface AABB {
  minX: number;
  maxX: number;
  minZ: number;
  maxZ: number;
  label?: string;
}

// Spawn pose: inside the shop right next to the Reception/POS Counter,
// facing inward toward the Central Island & Casual/Activewear back wall,
// with the closed glass double doors behind the user.
export const SPAWN_POSE = {
  position: [-4.6, SHOP.eyeHeight, 7.3] as [number, number, number],
  // Yaw in radians (0 looks toward -Z North). Negative tilts slightly East (+X) toward island center.
  yaw: -0.38,
  pitch: -0.04,
};

// Overview camera used behind the landing transition before zooming in
export const ENTRY_START_POSE = {
  position: [-3.4, 7.2, 8.8] as [number, number, number],
  yaw: -0.30,
  pitch: -0.28,
};

// Bounding-box colliders (X/Z footprint) so the player cannot clip through walls,
// closed entrance doors, counters, racks, displays, or furniture.
export const COLLIDERS: AABB[] = [
  // Outer walls
  { minX: -13.0, maxX: 13.0, minZ: -10.5, maxZ: -9.85, label: 'north-wall' },
  { minX: -13.0, maxX: 13.0, minZ: 9.85, maxZ: 10.6, label: 'south-wall-and-closed-doors' },
  { minX: -13.0, maxX: -12.35, minZ: -10.5, maxZ: 10.5, label: 'west-wall' },
  { minX: 12.35, maxX: 13.0, minZ: -10.5, maxZ: 10.5, label: 'east-wall' },

  // Fitting Room partition walls (leaving doorway x=-6.0, z=-7.5..-4.85 wide open!)
  { minX: -12.5, maxX: -5.85, minZ: -4.68, maxZ: -4.32, label: 'fitting-south-wall' },
  { minX: -6.18, maxX: -5.82, minZ: -10.0, maxZ: -7.5, label: 'fitting-east-wall-north' },
  { minX: -6.18, maxX: -5.82, minZ: -4.85, maxZ: -4.32, label: 'fitting-east-wall-south' },

  // Fitting Room interior furniture (bench, stool/mirror ledge)
  { minX: -8.6, maxX: -6.2, minZ: -5.8, maxZ: -4.72, label: 'fitting-teal-bench' },
  { minX: -12.2, maxX: -10.6, minZ: -9.8, maxZ: -8.5, label: 'fitting-stool-zone' },

  // Staff Storage partition walls (leaving doorway z=-4.5, x=7.0..9.7 wide open!)
  { minX: 5.82, maxX: 6.18, minZ: -10.0, maxZ: -4.32, label: 'storage-west-wall' },
  { minX: 5.82, maxX: 7.0, minZ: -4.68, maxZ: -4.32, label: 'storage-south-wall-left' },
  { minX: 9.7, maxX: 12.5, minZ: -4.68, maxZ: -4.32, label: 'storage-south-wall-right' },

  // Staff Storage chrome wire shelving along north wall
  { minX: 6.3, maxX: 12.2, minZ: -9.85, maxZ: -8.0, label: 'storage-shelving' },

  // Casual & Activewear back wall clothing depth
  { minX: -5.7, maxX: 5.7, minZ: -9.85, maxZ: -8.65, label: 'casual-wall-racks' },

  // Kids Swimwear wall racks
  { minX: -12.4, maxX: -11.0, minZ: -4.3, maxZ: 2.8, label: 'kids-west-rack' },
  { minX: -11.2, maxX: -6.9, minZ: -4.35, maxZ: -3.15, label: 'kids-north-rack' },

  // POS Checkout & Reception U-shaped counter
  { minX: -12.2, maxX: -10.1, minZ: 3.9, maxZ: 9.7, label: 'pos-west-arm' },
  { minX: -12.2, maxX: -7.15, minZ: 3.9, maxZ: 5.5, label: 'pos-north-arm' },
  { minX: -8.75, maxX: -7.15, minZ: 3.9, maxZ: 9.7, label: 'pos-east-arm' },
  // Swivel chair inside U
  { minX: -10.1, maxX: -8.75, minZ: 6.1, maxZ: 7.6, label: 'pos-chair' },

  // Central Island Display Table
  {
    minX: SHOP.island.x - SHOP.island.w / 2 - 0.1,
    maxX: SHOP.island.x + SHOP.island.w / 2 + 0.1,
    minZ: SHOP.island.z - SHOP.island.d / 2 - 0.1,
    maxZ: SHOP.island.z + SHOP.island.d / 2 + 0.1,
    label: 'central-island',
  },

  // Storefront Display Window plinth (South-East)
  { minX: 0.7, maxX: 11.4, minZ: 7.95, maxZ: 9.9, label: 'window-plinth' },

  // Shopping basket stack just left of window
  { minX: -1.15, maxX: 0.15, minZ: 8.1, maxZ: 9.45, label: 'shopping-baskets' },

  // East Swim Accessories & Gear Wall (includes inflatable rings sticking out)
  { minX: 10.6, maxX: 12.4, minZ: -3.9, maxZ: 7.3, label: 'swim-gear-wall' },
];
