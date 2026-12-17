import * as THREE from 'three';
import { createShip, setShipEngineState, setShipLandingGear, updateShipSystems } from './ship.js';
import { createStation } from './station.js';

const planetProfiles = [
  { biome: 'earthlike', prefix: 'VERDANT', sub: 'THE LIVING FRONTIER', color: 0x59866f, light: 0x91c98f, dark: 0x273b45, sky: 0xd4a28d, skyUpper: 0x5b7f9b, fog: 0xb9a797, ground: 0x596a58, hill: 0x7f9161, rock: 0x5e6256, crystal: 0xffc971, crystalName: 'Sun crystal', resource: 'crystal', temperature: [16, 24], cloudColor: 0xffedd7, cloudOpacity: .42, cloudBase: 48, cloudThickness: 44, hasWater: true, waterColor: 0x4e9e9c },
  { biome: 'volcanic', prefix: 'CINDER', sub: 'THE AMBER WILDS', color: 0xc47652, light: 0xe7a365, dark: 0x603a45, sky: 0xf0b875, skyUpper: 0x6d4560, fog: 0xc38f73, ground: 0x75463d, hill: 0xc17a4f, rock: 0x4d3840, crystal: 0xffa45f, crystalName: 'Star alloy', resource: 'alloy', temperature: [48, 82], cloudColor: 0xd58269, cloudOpacity: .42, cloudBase: 42, cloudThickness: 38, hasWater: false },
  { biome: 'glacier', prefix: 'GLACIERA', sub: 'THE QUIET NORTH', color: 0x76a6bb, light: 0xc6f3f1, dark: 0x344c6c, sky: 0xabc8d8, skyUpper: 0x45698f, fog: 0x9caec0, ground: 0x71899a, hill: 0xc3d7d4, rock: 0x536b83, crystal: 0x8eeeff, crystalName: 'Frost glass', resource: 'ice', temperature: [-68, -28], cloudColor: 0xe7f5ff, cloudOpacity: .42, cloudBase: 54, cloudThickness: 38, hasWater: true, waterColor: 0x8bcbd9 },
  { biome: 'sponge', prefix: 'MYCEL', sub: 'THE POROUS DEEP', color: 0x9c8172, light: 0xd2b68d, dark: 0x55435b, sky: 0xb8a5c1, skyUpper: 0x584f78, fog: 0x9b8ea8, ground: 0x8b6c66, hill: 0xc2a27d, rock: 0x594b61, crystal: 0xf1ba72, crystalName: 'Spore amber', resource: 'crystal', temperature: [8, 36], cloudColor: 0xcbb2dc, cloudOpacity: .43, cloudBase: 42, cloudThickness: 50, hasWater: true, waterColor: 0x8f7f99 },
  { biome: 'jelly', prefix: 'GELORA', sub: 'THE LUMINOUS TIDE', color: 0x7867a4, light: 0xf08ecb, dark: 0x342e69, sky: 0xb18cc5, skyUpper: 0x3e417b, fog: 0x8a79a8, ground: 0x574b82, hill: 0xa077b0, rock: 0x423a72, crystal: 0xff9ad5, crystalName: 'Lumen gel', resource: 'crystal', temperature: [2, 28], cloudColor: 0xe8a9e3, cloudOpacity: .45, cloudBase: 38, cloudThickness: 54, hasWater: true, waterColor: 0xa76db2 },
  { biome: 'gas', prefix: 'STRATUS', sub: 'THE CLOUD SEA', color: 0x80939e, light: 0xd6c6a9, dark: 0x35465c, sky: 0xb1b5c5, skyUpper: 0x4d6688, fog: 0x919fb0, ground: 0x777e89, hill: 0xb0a995, rock: 0x50576a, crystal: 0xf1d28d, crystalName: 'Ion shard', resource: 'alloy', temperature: [-24, 42], cloudColor: 0xe3e0d9, cloudOpacity: .5, cloudBase: 34, cloudThickness: 64, hasWater: false },
  { biome: 'desert', prefix: 'DUNES', sub: 'THE GLASS FRONTIER', color: 0xb48461, light: 0xe0bd87, dark: 0x594354, sky: 0xe5b48d, skyUpper: 0x706282, fog: 0xc4a184, ground: 0x9b704d, hill: 0xd0a66d, rock: 0x66544c, crystal: 0xffd18c, crystalName: 'Sun crystal', resource: 'crystal', temperature: [30, 66], cloudColor: 0xf2d6bc, cloudOpacity: .3, cloudBase: 62, cloudThickness: 26, hasWater: false },
  { biome: 'toxic', prefix: 'VESPER', sub: 'THE SPORE MARCH', color: 0x82936b, light: 0xd1d87f, dark: 0x3e4c48, sky: 0xb5ab82, skyUpper: 0x525d66, fog: 0x9d9b78, ground: 0x64704f, hill: 0x9b9b61, rock: 0x4d5548, crystal: 0xd5ef75, crystalName: 'Spore amber', resource: 'crystal', temperature: [14, 42], cloudColor: 0xb9c486, cloudOpacity: .48, cloudBase: 36, cloudThickness: 48, hasWater: true, waterColor: 0x82946b },
  { biome: 'radioactive', prefix: 'IONIS', sub: 'THE GLASS RIFT', color: 0x91a876, light: 0xd7f394, dark: 0x38435c, sky: 0x9da98a, skyUpper: 0x3f5064, fog: 0x839274, ground: 0x646e50, hill: 0x9ea663, rock: 0x434a4a, crystal: 0xbaff69, crystalName: 'Ion shard', resource: 'alloy', temperature: [-8, 38], cloudColor: 0xc3df9c, cloudOpacity: .38, cloudBase: 46, cloudThickness: 36, hasWater: false },
  { biome: 'marsh', prefix: 'MIRE', sub: 'THE STILL GREEN', color: 0x6f9580, light: 0xb6d5aa, dark: 0x354e53, sky: 0xa2b9ae, skyUpper: 0x506c70, fog: 0x80998e, ground: 0x536e5e, hill: 0x78947a, rock: 0x4b5a53, crystal: 0x9ce8bd, crystalName: 'Bog glass', resource: 'ice', temperature: [8, 32], cloudColor: 0xb4d0c0, cloudOpacity: .52, cloudBase: 30, cloudThickness: 42, hasWater: true, waterColor: 0x618b83 },
  { biome: 'barren', prefix: 'KAIROS', sub: 'THE EMPTY REACH', color: 0x8c8580, light: 0xc6bbb0, dark: 0x3e4148, sky: 0xb5a99f, skyUpper: 0x505664, fog: 0x98918d, ground: 0x77716d, hill: 0x9b938a, rock: 0x55545a, crystal: 0xc9a98c, crystalName: 'Star alloy', resource: 'alloy', temperature: [-42, 48], cloudColor: 0xc6bdb0, cloudOpacity: .16, cloudBase: 64, cloudThickness: 18, hasWater: false },
  { biome: 'exotic', prefix: 'MIRR', sub: 'THE PRISMATIC WASTE', color: 0x8a6fb0, light: 0xefabd8, dark: 0x34345e, sky: 0xc4a3c8, skyUpper: 0x414d80, fog: 0x9e86a8, ground: 0x615278, hill: 0x9b75a0, rock: 0x49405f, crystal: 0xf4a9eb, crystalName: 'Lumen gel', resource: 'crystal', temperature: [-12, 34], cloudColor: 0xe7b3dd, cloudOpacity: .4, cloudBase: 44, cloudThickness: 46, hasWater: false }
];
const terrainMaterials = ['soil', 'meadow', 'stone', 'sand', 'basalt', 'ice', 'silt', 'wetland', 'crystal', 'cave'];
const terrainZoneLayouts = {
  earthlike: ['plain', 'hills', 'mountains', 'river', 'marsh', 'cave', 'ocean'],
  volcanic: ['plain', 'hills', 'mountains', 'volcano', 'lavapool', 'cave', 'river'],
  glacier: ['plain', 'mountains', 'glacier', 'icepool', 'river', 'cave', 'hills'],
  sponge: ['plain', 'hills', 'mountains', 'river', 'marsh', 'cave', 'crystal'],
  jelly: ['plain', 'hills', 'mountains', 'ocean', 'river', 'cave', 'crystal'],
  gas: ['plain', 'hills', 'mountains', 'ocean', 'icepool', 'cave', 'crystal'],
  desert: ['plain', 'dunes', 'hills', 'mountains', 'river', 'ocean', 'cave'],
  toxic: ['plain', 'marsh', 'hills', 'mountains', 'river', 'waterpool', 'cave'],
  radioactive: ['plain', 'mountains', 'crystal', 'volcano', 'lavapool', 'icepool', 'cave'],
  marsh: ['plain', 'marsh', 'river', 'waterpool', 'hills', 'cave', 'ocean'],
  barren: ['plain', 'hills', 'mountains', 'dunes', 'crater', 'icepool', 'cave'],
  exotic: ['plain', 'hills', 'mountains', 'crystal', 'ocean', 'icepool', 'cave']
};
const terrainZoneMaterials = {
  plain: 'soil', hills: 'meadow', mountains: 'stone', dunes: 'sand',
  volcano: 'basalt', lavapool: 'basalt', river: 'silt', glacier: 'ice',
  icepool: 'ice', ocean: 'silt', waterpool: 'wetland', marsh: 'wetland',
  cave: 'cave', crystal: 'crystal', crater: 'stone'
};
const terrainZoneLabels = {
  plain: 'PLAINS', hills: 'ROLLING HILLS', mountains: 'MOUNTAINS',
  dunes: 'DUNE SEA', volcano: 'VOLCANIC RIDGE', lavapool: 'LAVA FIELDS',
  river: 'RIVER VALLEY', glacier: 'GLACIER', icepool: 'ICE POOL',
  ocean: 'OCEAN', waterpool: 'WATER POOL', marsh: 'MARSHLAND',
  cave: 'CAVE SYSTEM', crystal: 'CRYSTAL FIELDS', crater: 'CRATERLAND'
};
const neighborOffsets = [
  [0, 0, -1], [1, 0, 0], [-1, 0, 0],
  [0, 1, 0], [0, -1, 0], [0, 0, 1]
];
const weatherLabels = {
  CLEAR: 'CLEAR', 'HIGH WIND': 'WIND', 'LIGHT RAIN': 'RAIN', 'HEAVY RAIN': 'RAIN',
  SNOWFALL: 'SNOW', BLIZZARD: 'SNOW', ASHFALL: 'ASH', 'HEAT HAZE': 'HAZE',
  'TOXIC SPORES': 'SPORES', 'ACID RAIN': 'ACID', 'CLOUD SURGE': 'CLOUDS',
  'ELECTRIC STORM': 'STORM', 'SPORE DRIFT': 'SPORES', MIST: 'MIST',
  'LUMEN MIST': 'MIST', 'ION RAIN': 'RAIN', 'DUST FRONT': 'DUST',
  SANDSTORM: 'DUST', 'ION SQUALL': 'SQUALL', FALLOUT: 'FALLOUT',
  'DENSE FOG': 'FOG', 'DUST DEVIL': 'DUST', 'PRISMATIC HAZE': 'HAZE'
};
const originNeighborBiomes = {
  '0,0,-1': 'volcanic',
  '1,0,0': 'glacier',
  '-1,0,0': 'sponge',
  '0,1,0': 'jelly',
  '0,-1,0': 'gas',
  '0,0,1': 'desert'
};
const PLANET_SPACING = 420;

function coordinateSeed(x, y, z) {
  let hash = 2166136261;
  for (const coordinate of [x, y, z]) hash = Math.imul(hash ^ coordinate, 16777619);
  return hash >>> 0 || 1;
}

function createPlanetAt(x, y, z) {
  const hash = coordinateSeed(x, y, z);
  const random = seededRandom(hash);
  const home = x === 0 && y === 0 && z === 0;
  const originBiome = originNeighborBiomes[`${x},${y},${z}`];
  const profile = home
    ? planetProfiles[0]
    : originBiome
      ? planetProfiles.find(item => item.biome === originBiome)
      : planetProfiles[hash % planetProfiles.length];
  const reliefStyles = [
    { name: 'CALM', scale: .48 },
    { name: 'ROLLING', scale: .9 },
    { name: 'MOUNTAINOUS', scale: 1.38 },
    { name: 'FRACTURED', scale: 1.15 }
  ];
  const relief = home ? reliefStyles[1] : reliefStyles[Math.floor(random() * reliefStyles.length)];
  const temperature = profile.temperature[0] + Math.floor(random() * (profile.temperature[1] - profile.temperature[0] + 1));
  const weatherByBiome = {
    earthlike: ['CLEAR', 'LIGHT RAIN', 'HIGH WIND'],
    volcanic: ['ASHFALL', 'HEAT HAZE', 'CLEAR'],
    glacier: ['SNOWFALL', 'BLIZZARD', 'CLEAR'],
    sponge: ['SPORE DRIFT', 'MIST', 'CLEAR'],
    jelly: ['LUMEN MIST', 'ION RAIN', 'CLEAR'],
    gas: ['CLOUD SURGE', 'ELECTRIC STORM', 'CLEAR'],
    desert: ['DUST FRONT', 'SANDSTORM', 'CLEAR'],
    toxic: ['TOXIC SPORES', 'ACID RAIN', 'MIST'],
    radioactive: ['ION SQUALL', 'FALLOUT', 'CLEAR'],
    marsh: ['DENSE FOG', 'HEAVY RAIN', 'CLEAR'],
    barren: ['DUST DEVIL', 'CLEAR', 'CLEAR'],
    exotic: ['PRISMATIC HAZE', 'LUMEN MIST', 'CLEAR']
  };
  const oceanWorld = Boolean(profile.hasWater && hash % 13 === 3);
  const suffix = hash.toString(36).slice(-3).toUpperCase();
  return {
    ...profile,
    id: `world_${x}_${y}_${z}`,
    name: home || originBiome ? profile.prefix : `${profile.prefix} ${suffix}`,
    sub: `${profile.sub} · ${relief.name} TERRAIN${oceanWorld ? ' · WATERWORLD' : ''}`,
    weather: `${temperature < 0 ? '−' : ''}${Math.abs(temperature)}°`,
    weatherType: weatherByBiome[profile.biome][Math.floor(random() * weatherByBiome[profile.biome].length)],
    oceanWorld,
    seed: (hash % 1000000) / 1000,
    grid: { x, y, z },
    relief: relief.name,
    reliefScale: relief.scale
  };
}

let planets = [];
let activePlanet = createPlanetAt(0, 0, 0);
let spacePlanetPositions = Object.create(null);
const terrainEdits = new Map();
const surfaceRegionCache = new Map();
const terrainMaterialCache = new Map();
const terrainPaletteCache = new Map();
const surfaceColorA = new THREE.Color();
const surfaceColorB = new THREE.Color();
const snowSurfaceColor = new THREE.Color(0xeaf4f1);
let terrainTool = 'MINE';
let terrainRadius = 4.5;
let terrainWeather = null;
let weatherParticles = null;
const animatedWater = [];
let caveProfileCache = null;
const floatingIslands = [];
const windPlants = [];
let riverProfileCache = null;
let waterSurfaceLevel = 0;
let underwater = false;
let planetaryFog = null;

function updatePlanetNeighborhood() {
  planets = [activePlanet];
  spacePlanetPositions = Object.create(null);
  spacePlanetPositions[activePlanet.id] = new THREE.Vector3();
  for (const [dx, dy, dz] of neighborOffsets) {
    const planet = createPlanetAt(activePlanet.grid.x + dx, activePlanet.grid.y + dy, activePlanet.grid.z + dz);
    planets.push(planet);
    spacePlanetPositions[planet.id] = new THREE.Vector3(dx * PLANET_SPACING, dy * PLANET_SPACING, dz * PLANET_SPACING);
  }
}

updatePlanetNeighborhood();

const scene = new THREE.Scene();
scene.background = new THREE.Color(planets[0].sky);
scene.fog = new THREE.Fog(planets[0].fog, 74, 235);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, .1, 1600);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
document.querySelector('#game').appendChild(renderer.domElement);

const skyLight = new THREE.HemisphereLight(0xdce9ff, 0x59664f, 1.05);
scene.add(skyLight);
const ambientFill = new THREE.AmbientLight(0x9eabb2, .22);
scene.add(ambientFill);
const sunlight = new THREE.DirectionalLight(0xffd5a5, 2.8);
sunlight.position.set(-58, 61, -156);
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(2048, 2048);
sunlight.shadow.camera.left = -80;
sunlight.shadow.camera.right = 80;
sunlight.shadow.camera.top = 80;
sunlight.shadow.camera.bottom = -80;
sunlight.shadow.camera.near = .5;
sunlight.shadow.camera.far = 420;
sunlight.shadow.bias = -.00012;
sunlight.shadow.normalBias = .035;
scene.add(sunlight);
scene.add(sunlight.target);
let planetaryEnvironment = null;
let deepSpaceBackground = null;
const skyMoons = [];

const world = new THREE.Group();
scene.add(world);
const distantSystem = new THREE.Group();
scene.add(distantSystem);
const spaceSystem = new THREE.Group();
spaceSystem.visible = false;
scene.add(spaceSystem);
const meteorSystem = new THREE.Group();
scene.add(meteorSystem);
const shootingStars = [];
const CHUNK_SIZE = 16;
const TERRAIN_SUBDIVISIONS = CHUNK_SIZE * 2;
const VIEW_RADIUS = 5;
const MID_TERRAIN_SEGMENTS = 64;
const MID_TERRAIN_STEP = 16;
const HORIZON_TERRAIN_SEGMENTS = 100;
const HORIZON_TERRAIN_STEP = 24;
const terrainChunks = new Map();
let farTerrain = null;
let horizonTerrain = null;
let farTerrainBuildEpoch = 0;
let lastFarBucketX = null;
let lastFarBucketZ = null;
const terrainChunkQueue = [];
let terrainChunkBuildScheduled = false;
let terrainBuildEpoch = 0;
const creatures = [];
const discoveries = new Set();
const shared = {
  sphere: new THREE.SphereGeometry(1, 32, 24),
  smallSphere: new THREE.SphereGeometry(1, 16, 12),
  box: new THREE.BoxGeometry(1, 1, 1),
  cylinder: new THREE.CylinderGeometry(1, 1, 1, 12),
  ring: new THREE.TorusGeometry(1, .035, 6, 40),
  capsule: new THREE.CapsuleGeometry(.09, .35, 3, 6),
  grassBlade: new THREE.ConeGeometry(.055, 1, 5),
  treeTrunk: new THREE.CylinderGeometry(.13, .25, 1, 7),
  treeCrown: new THREE.SphereGeometry(1, 24, 16)
};
const paintJobs = [
  { name: 'PIONEER STANDARD', color: 0xe7e6dc, accent: 0xeab779, description: 'Warm ceramic and a little frontier gold.' },
  { name: 'DEEP CURRENT', color: 0x4f8190, accent: 0x9cf2df, description: 'Ocean blue with a cool ion glow.' },
  { name: 'DUSK RUNNER', color: 0x8c6179, accent: 0xffc28c, description: 'Plum enamel for long twilight flights.' },
  { name: 'SOLAR FLARE', color: 0xd17a4f, accent: 0xffdf9a, description: 'A bright signal in a very big sky.' }
];

const player = { x: 0, y: 1.72, z: 5, yaw: 0, pitch: 0, ship: false, shipY: 1.15, speed: 10, zoom: 8, health: 100, shield: 100, oxygen: 100 };
const inventory = { crystal: 0, alloy: 0, ice: 0 };
const supplies = { oxygenCells: 1 };
const researchedWorlds = new Set();
const keys = new Set();
const collected = new Set();
const minedDeposits = new Set();
let skyDome = null;
let cloudSystem = null;
let cloudMaterial = null;
let spaceFlight = false;
const spaceVelocity = new THREE.Vector3();
let resources = [];
let ship = null;
let shipLight = null;
let clock = new THREE.Clock();
let toastTimer = 0;
let isLocked = false;
let fallbackPlaying = false;
let preferFallback = false;
let muted = false;
let ambienceGain = null;
let cameraMode = 1;
let dockedStation = false;
let shipInteriorMode = false;
let station = null;
let stationPosition = null;
let xrBaseReferenceSpace = null;
let xrReferenceOffsetKey = '';
let xrTurnOffset = 0;
const xrInput = { moveX: 0, moveY: 0, turnX: 0, turnY: 0 };
let missionComplete = false;
let engineLevel = 1;
let activePaint = 0;
let chartOpen = false;
let inventoryOpen = false;
let displayedTerrainZone = '';
let touchPlaying = false;
let touchLookPointer = null;
let fallbackLookPointer = null;
const atmosphericVelocity = new THREE.Vector3();

const $ = (selector) => document.querySelector(selector);
const ui = {
  sector: $('#sector-label'),
  mode: $('#mode-label'),
  missionCount: $('#mission-count'),
  missionFill: $('#mission-fill'),
  missionHint: $('#mission-hint'),
  planetName: $('#planet-name'),
  planetDescription: $('#planet-description'),
  planetWeather: $('#planet-weather'),
  planetVisual: $('#planet-visual'),
  total: $('#inventory-total'),
  counts: { crystal: $('#count-crystal'), alloy: $('#count-alloy'), ice: $('#count-ice') },
  destinationList: $('#destination-list'),
  chartFootnote: $('#chart-footnote'),
  chartOverlay: $('#chart-overlay'),
  chartDestinationList: $('#chart-destination-list'),
  inventoryOverlay: $('#inventory-overlay'),
  prompt: $('#interaction-prompt'),
  promptKey: $('#interaction-key'),
  promptText: $('#interaction-text'),
  reticle: $('#reticle'),
  toast: $('#toast'),
  lock: $('#lock-overlay'),
  pause: $('#pause-overlay'),
  shipHud: $('#ship-hud'),
  altitudeLabel: $('#ship-hud .ship-altitude > span'),
  altitude: $('#ship-altitude'),
  altitudeFill: $('#altitude-fill'),
  xrButton: $('#xr-button'),
  coordinates: $('#coordinates'),
  altitudeFoot: $('#altitude'),
  viewText: $('#view-button span:nth-child(2)'),
  controlHint: $('#control-hint'),
  healthValue: $('#health-value'),
  shieldValue: $('#shield-value'),
  oxygenValue: $('#oxygen-value'),
  healthFill: $('#health-fill'),
  shieldFill: $('#shield-fill'),
  oxygenFill: $('#oxygen-fill'),
  inventorySlots: $('#inventory-slots'),
  backpackTotal: $('#backpack-total'),
  oxygenCells: $('#oxygen-cells'),
  discoveryCount: $('#discovery-count'),
  guideStatus: $('#guide-status'),
  paintOptions: $('#paint-options'),
  paintDescription: $('#paint-description'),
  engineLevel: $('#engine-level'),
  workshopUpgrade: $('#workshop-upgrade')
};

function hash2(x, z, seed = activePlanet.seed) {
  const value = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453;
  return value - Math.floor(value);
}

const perlinGradients = [
  [1, 0], [.7071, .7071], [0, 1], [-.7071, .7071],
  [-1, 0], [-.7071, -.7071], [0, -1], [.7071, -.7071]
];

function valueNoise(x, z, seed = activePlanet.seed) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const fade = (value) => value * value * value * (value * (value * 6 - 15) + 10);
  const sx = fade(fx), sz = fade(fz);
  const dot = (gx, gz, dx, dz) => {
    const gradient = perlinGradients[Math.floor(hash2(gx, gz, seed) * perlinGradients.length)];
    return gradient[0] * dx + gradient[1] * dz;
  };
  const top = THREE.MathUtils.lerp(dot(ix, iz, fx, fz), dot(ix + 1, iz, fx - 1, fz), sx);
  const bottom = THREE.MathUtils.lerp(dot(ix, iz + 1, fx, fz - 1), dot(ix + 1, iz + 1, fx - 1, fz - 1), sx);
  return THREE.MathUtils.clamp(THREE.MathUtils.lerp(top, bottom, sz) * 1.55, -1, 1);
}

function fractalNoise(x, z) {
  let total = 0, amplitude = .56, frequency = 1, normalizer = 0;
  for (let octave = 0; octave < 4; octave++) {
    total += valueNoise(x * frequency, z * frequency, activePlanet.seed + octave * 13.1) * amplitude;
    normalizer += amplitude;
    frequency *= 2.03;
    amplitude *= .48;
  }
  return total / normalizer;
}

function getTerrainRegionCell(cellX, cellZ) {
  const key = `${cellX},${cellZ}`;
  let region = surfaceRegionCache.get(key);
  if (region) return region;
  const size = 112;
  const centerX = (cellX + .2 + hash2(cellX, cellZ, activePlanet.seed + 601) * .6) * size;
  const centerZ = (cellZ + .2 + hash2(cellX, cellZ, activePlanet.seed + 907) * .6) * size;
  const layout = terrainZoneLayouts[activePlanet.biome] || terrainZoneLayouts.earthlike;
  const type = layout[Math.floor(hash2(cellX, cellZ, activePlanet.seed + 1249) * layout.length)];
  region = {
    id: key,
    type,
    material: terrainZoneMaterials[type],
    centerX,
    centerZ,
    radius: 48 + hash2(cellX, cellZ, activePlanet.seed + 1613) * 18
  };
  surfaceRegionCache.set(key, region);
  return region;
}

function getTerrainRegionAt(x, z) {
  const size = 112;
  const cellX = Math.floor(x / size), cellZ = Math.floor(z / size);
  let nearest = null, second = null;
  for (let ox = -1; ox <= 1; ox++) {
    for (let oz = -1; oz <= 1; oz++) {
      const region = getTerrainRegionCell(cellX + ox, cellZ + oz);
      region.distance = Math.hypot(x - region.centerX, z - region.centerZ);
      if (!nearest || region.distance < nearest.distance) {
        second = nearest;
        nearest = region;
      } else if (!second || region.distance < second.distance) {
        second = region;
      }
    }
  }
  const homeDistance = Math.hypot(x, z);
  if (activePlanet.id === 'world_0_0_0' && homeDistance < 38) {
    return {
      type: 'plain',
      material: 'soil',
      centerX: 0,
      centerZ: 0,
      radius: 38,
      secondary: nearest,
      blend: THREE.MathUtils.smoothstep(homeDistance, 22, 38)
    };
  }
  const landingDistance = Math.hypot(x, z + 8);
  if (landingDistance < 36) {
    return {
      type: 'plain',
      material: 'soil',
      centerX: 0,
      centerZ: -8,
      radius: 36,
      secondary: nearest,
      blend: THREE.MathUtils.smoothstep(landingDistance, 18, 36)
    };
  }
  const gap = second ? second.distance - nearest.distance : Infinity;
  return {
    ...nearest,
    secondary: second,
    blend: second ? .5 * (1 - THREE.MathUtils.smoothstep(gap, 0, 18)) : 0
  };
}

function makeTerrainDetailMap(kind) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  const image = context.createImageData(size, size);
  const patternFrequency = kind === 'sand' ? 11 : kind === 'ice' ? 19 : kind === 'stone' || kind === 'basalt' ? 15 : 9;
  const seed = terrainMaterials.indexOf(kind) * 173 + 81;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const broad = valueNoise(x / 32, y / 32, seed) * .55;
      const grain = valueNoise(x / 5, y / 5, seed + 29) * .28;
      const line = Math.sin((x * (kind === 'sand' ? 1 : 3) + y * (kind === 'stone' ? 1 : 2)) * Math.PI * 2 * patternFrequency / size);
      const detail = kind === 'ice' ? Math.pow(Math.max(0, 1 - Math.abs(line)), 10) : kind === 'sand' ? line * .2 : kind === 'basalt' || kind === 'stone' ? Math.pow(Math.max(0, line), 8) * .28 : line * .08;
      const value = THREE.MathUtils.clamp(Math.round(206 + (broad + grain + detail) * 72), 115, 255);
      const index = (y * size + x) * 4;
      image.data[index] = value;
      image.data[index + 1] = value;
      image.data[index + 2] = value;
      image.data[index + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  return canvas;
}

function getTerrainMaterials() {
  const key = activePlanet.biome;
  if (terrainMaterialCache.has(key)) return terrainMaterialCache.get(key);
  const materials = terrainMaterials.map((kind) => {
    const canvas = makeTerrainDetailMap(kind);
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    map.wrapS = map.wrapT = THREE.RepeatWrapping;
    map.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
    const reliefMap = map.clone();
    reliefMap.colorSpace = THREE.NoColorSpace;
    reliefMap.wrapS = reliefMap.wrapT = THREE.RepeatWrapping;
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map,
      roughnessMap: reliefMap,
      bumpMap: reliefMap,
      bumpScale: kind === 'ice' || kind === 'crystal' ? .12 : .28,
      roughness: kind === 'ice' ? .34 : kind === 'crystal' ? .42 : kind === 'wetland' ? .74 : .92,
      metalness: kind === 'crystal' ? .08 : 0,
      vertexColors: true
    });
    material.userData.sharedTerrainMaterial = true;
    return material;
  });
  terrainMaterialCache.set(key, materials);
  return materials;
}

function getCaveProfile() {
  if (caveProfileCache?.id === activePlanet.id) return caveProfileCache;
  const random = seededRandom(Math.floor(activePlanet.seed * 1000) + 58031);
  caveProfileCache = {
    id: activePlanet.id,
    x: -40 + random() * 22,
    z: -35 + random() * 20,
    floor: 7 + random() * 4,
    radius: 4 + random() * 1.4,
    length: 22 + random() * 10
  };
  return caveProfileCache;
}

function getRiverProfile() {
  if (!activePlanet.hasWater || activePlanet.oceanWorld) return null;
  if (riverProfileCache?.id === activePlanet.id) return riverProfileCache;
  const random = seededRandom(Math.floor(activePlanet.seed * 1000) + 29117);
  const start = { x: -55 + random() * 18, z: 8 + random() * 20 };
  const end = { x: 2, z: -38 };
  const points = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    points.push({
      x: THREE.MathUtils.lerp(start.x, end.x, t) + Math.sin(t * Math.PI * 2) * 7,
      z: THREE.MathUtils.lerp(start.z, end.z, t) + Math.sin(t * Math.PI * 3) * 4
    });
  }
  riverProfileCache = { id: activePlanet.id, points, width: activePlanet.biome === 'marsh' ? 2.3 : 1.55 };
  return riverProfileCache;
}

function terrainHeight(x, z) {
  const broad = fractalNoise(x * .009, z * .009);
  const detail = fractalNoise((x + 431) * .024, (z - 271) * .024);
  const grain = fractalNoise((x - 37) * .055, (z + 59) * .055);
  const ridge = 1 - Math.abs(fractalNoise((x - 91) * .012, (z + 117) * .012));
  const scale = activePlanet.reliefScale;
  let height;
  switch (activePlanet.biome) {
    case 'volcanic':
      height = 17 + broad * 21 * scale + detail * 4 + Math.pow(ridge, 1.35) * 12 * scale + grain;
      height -= Math.max(0, 1 - Math.hypot(x + 54, z - 31) / 18) * 8;
      break;
    case 'glacier':
      height = 23 + broad * 22 * scale + detail * 3 + Math.pow(ridge, 1.25) * 10 * scale + grain * .5;
      break;
    case 'sponge': {
      const pores = 1 - Math.abs(fractalNoise(x * .032, z * .032));
      height = 18 + broad * 14 * scale + detail * 4 + grain;
      height -= Math.pow(Math.max(0, pores - .34), 2) * 48;
      break;
    }
    case 'jelly':
      height = 16 + broad * 13 * scale + detail * 3 + Math.sin(x * .035 + broad * 2) * 2.4 + Math.sin(z * .028) * 1.5;
      break;
    case 'gas':
      height = 31 + broad * 8 * scale + detail * 2 + Math.sin(x * .023 + z * .017) * 3 + Math.sin(z * .031) * 2;
      break;
    case 'desert':
      height = 13 + broad * 19 * scale + detail * 3 + Math.sin((x + z) * .025) * 2.8;
      break;
    case 'toxic':
      height = 17 + broad * 17 * scale + detail * 3.5 + Math.pow(ridge, 1.4) * 9 * scale + grain;
      height -= Math.max(0, 1 - Math.hypot(x + 24, z - 36) / 17) * 13;
      break;
    case 'radioactive':
      height = 20 + broad * 19 * scale + detail * 3.5 + Math.pow(ridge, 1.7) * 15 * scale + grain;
      break;
    case 'marsh':
      height = 13 + broad * 9 * scale + detail * 3 + Math.sin(x * .02 + broad) * 2 + Math.sin(z * .027) * 1.5;
      height -= Math.max(0, 1 - Math.hypot(x - 31, z - 8) / 22) * 10;
      break;
    case 'barren':
      height = 14 + broad * 22 * scale + detail * 3.5 + Math.pow(ridge, 1.35) * 12 * scale + grain;
      break;
    case 'exotic':
      height = 18 + broad * 16 * scale + detail * 4 + Math.sin(x * .047 + z * .024) * 4 + Math.cos(z * .035) * 3;
      break;
    default:
      height = 20 + broad * 19 * scale + detail * 3.5 + (ridge - .42) * 8 * scale + grain;
  }
  const continental = valueNoise((x + 311) * .006, (z - 173) * .006, activePlanet.seed + 67);
  const highlands = Math.pow(1 - Math.abs(valueNoise((x - 57) * .013, (z + 227) * .013, activePlanet.seed + 91)), 2);
  const foldedRidge = 1 - Math.abs(fractalNoise((x + 303) * .021, (z - 149) * .021));
  const landformBlend = THREE.MathUtils.smoothstep(Math.hypot(x, z), 24, 72);
  height += Math.max(0, continental + .12) * 9 * scale * landformBlend;
  height += Math.pow(Math.max(0, foldedRidge - .5), 2.4) * 22 * scale * landformBlend;
  height += highlands * 3.5 * scale * landformBlend;
  const craterX = (hash2(19, 53) - .5) * 112;
  const craterZ = (hash2(83, 11) - .5) * 112;
  const craterDistance = Math.hypot(x - craterX, z - craterZ);
  const craterBowl = 1 - THREE.MathUtils.smoothstep(craterDistance, 0, 20);
  const craterRim = 1 - THREE.MathUtils.smoothstep(Math.abs(craterDistance - 17), 0, 7);
  height += (craterRim * 4 * scale - craterBowl * craterBowl * 8 * scale) * landformBlend;
  const basin = Math.max(0, 1 - Math.hypot(x + 66, z - 58) / 34);
  height -= basin * basin * 12 * landformBlend;
  const cave = getCaveProfile();
  const caveProgress = z - cave.z;
  if (!activePlanet.oceanWorld && caveProgress > 0 && caveProgress < cave.length) {
    const opening = THREE.MathUtils.smoothstep(caveProgress, 0, 3)
      * (1 - THREE.MathUtils.smoothstep(caveProgress, cave.length - 3, cave.length));
    const across = Math.abs(x - cave.x);
    const carve = opening * (1 - THREE.MathUtils.smoothstep(across, cave.radius, cave.radius + 3.2));
    if (carve > 0) height = THREE.MathUtils.lerp(height, cave.floor + 1.5, carve);
  }
  if (activePlanet.hasWater) {
    const lakeDistance = Math.hypot(x - 2, z + 38);
    const shoreline = lakeDistance + fractalNoise((x + 167) * .045, (z - 83) * .045) * 4;
    height -= 20 * (1 - THREE.MathUtils.smoothstep(shoreline, 12, 30));
  }
  const river = getRiverProfile();
  if (river) {
    let riverDistance = Infinity;
    for (let i = 0; i < river.points.length - 1; i++) {
      const a = river.points[i], b = river.points[i + 1];
      const dx = b.x - a.x, dz = b.z - a.z;
      const t = THREE.MathUtils.clamp(((x - a.x) * dx + (z - a.z) * dz) / (dx * dx + dz * dz), 0, 1);
      riverDistance = Math.min(riverDistance, Math.hypot(x - (a.x + dx * t), z - (a.z + dz * t)));
    }
    if (riverDistance < river.width * 2.8) {
      const channel = 1 - THREE.MathUtils.smoothstep(riverDistance, river.width, river.width * 2.8);
      height -= channel * 3.2;
    }
  }
  if (activePlanet.biome === 'marsh') {
    const wetland = Math.max(0, 1 - Math.hypot(x - 31, z - 8) / 25);
    height -= wetland * wetland * 5;
  }
  const region = getTerrainRegionAt(x, z);
  const featureDelta = (zone) => {
    if (!zone) return 0;
    const dx = x - zone.centerX, dz = z - zone.centerZ;
    const distance = Math.hypot(dx, dz);
    const local = fractalNoise((x - zone.centerX + 401) * .028, (z - zone.centerZ - 157) * .028);
    switch (zone.type) {
      case 'plain': {
        const level = 18 + valueNoise(x * .008, z * .008, activePlanet.seed + 211) * 1.4;
        return (level - height) * .84;
      }
      case 'hills':
        return 3 + local * 4 + Math.sin(x * .022 + z * .014) * 1.4;
      case 'mountains': {
        const roundedRidge = 1 - Math.abs(fractalNoise((dx + 181) * .018, (dz - 97) * .018));
        return Math.pow(roundedRidge, 1.35) * 19 + Math.max(0, local) * 5;
      }
      case 'volcano': {
        const cone = 36 * (1 - THREE.MathUtils.smoothstep(distance, 8, 42));
        const crater = 17 * (1 - THREE.MathUtils.smoothstep(distance, 2, 10));
        return cone - crater;
      }
      case 'river': {
        const channelX = zone.centerX + Math.sin(dz * .065) * 10;
        const channelDistance = Math.abs(x - channelX);
        return -7 * (1 - THREE.MathUtils.smoothstep(channelDistance, 2.5, 11));
      }
      case 'glacier':
        return Math.max(0, local) * 10 + Math.abs(fractalNoise(x * .009, z * .009)) * 2;
      case 'icepool':
      case 'ocean':
      case 'waterpool':
      case 'lavapool': {
        const radius = zone.radius * (zone.type === 'ocean' ? .74 : .43);
        const basin = 1 - THREE.MathUtils.smoothstep(distance, radius * .62, radius);
        const floor = zone.type === 'lavapool' ? 14 : 11;
        return -Math.max(0, height - floor) * basin;
      }
      case 'cave': {
        const channelX = zone.centerX + Math.sin(dz * .08) * 5;
        const tunnel = 1 - THREE.MathUtils.smoothstep(Math.abs(x - channelX), 4, 10);
        const along = 1 - THREE.MathUtils.smoothstep(Math.abs(dz), 22, 31);
        return (8 - height) * tunnel * along;
      }
      case 'dunes':
        return Math.sin((x + z) * .035 + local * 1.5) * 3.5;
      case 'marsh':
        return -Math.max(0, 1 - distance / (zone.radius * .65)) * 8;
      case 'crystal':
        return Math.pow(Math.max(0, 1 - Math.abs(local)), 3) * 17;
      case 'crater': {
        const bowl = 1 - THREE.MathUtils.smoothstep(distance, 8, 29);
        const rim = 1 - THREE.MathUtils.smoothstep(Math.abs(distance - 31), 0, 7);
        return rim * 11 - bowl * 16;
      }
      default:
        return 0;
    }
  };
  const primaryDelta = featureDelta(region);
  height += region.blend && region.secondary
    ? THREE.MathUtils.lerp(primaryDelta, featureDelta(region.secondary), region.blend)
    : primaryDelta;
  if (activePlanet.oceanWorld) height -= 32;
  const edits = terrainEdits.get(activePlanet.id);
  if (edits) {
    for (const edit of edits) {
      const distance = Math.hypot(x - edit.x, z - edit.z);
      if (distance >= edit.radius) continue;
      const influence = 1 - THREE.MathUtils.smoothstep(distance, 0, edit.radius);
      if (edit.mode === 'MINE') height -= edit.strength * influence;
      else if (edit.mode === 'CREATE') height += edit.strength * influence;
      else if (edit.mode === 'FLATTEN') height = THREE.MathUtils.lerp(height, edit.level, influence);
    }
  }
  if (!Number.isFinite(height)) throw new Error(`Invalid terrain sample at ${x}, ${z} on ${activePlanet.id}`);
  return THREE.MathUtils.clamp(height, -18, 135);
}

function getTerrainPalette() {
  const key = activePlanet.biome;
  if (terrainPaletteCache.has(key)) return terrainPaletteCache.get(key);
  const ground = new THREE.Color(activePlanet.ground);
  const hill = new THREE.Color(activePlanet.hill);
  const rock = new THREE.Color(activePlanet.rock);
  const light = new THREE.Color(activePlanet.light);
  const dark = new THREE.Color(activePlanet.dark);
  const water = new THREE.Color(activePlanet.waterColor || activePlanet.dark);
  const palette = {
    plain: ground.clone().lerp(hill, .28),
    hills: ground.clone().lerp(hill, .65),
    mountains: rock.clone().lerp(hill, .12),
    volcano: dark.clone().lerp(rock, .38),
    lavapool: dark.clone().lerp(rock, .38),
    river: ground.clone().lerp(water, .24),
    glacier: ground.clone().lerp(light, .62),
    icepool: ground.clone().lerp(light, .62),
    ocean: ground.clone().lerp(water, .28),
    waterpool: ground.clone().lerp(water, .48),
    cave: rock.clone().lerp(dark, .5),
    dunes: ground.clone().lerp(hill, .72),
    marsh: ground.clone().lerp(water, .3),
    crystal: ground.clone().lerp(light, .48),
    crater: rock.clone().lerp(ground, .25)
  };
  terrainPaletteCache.set(key, palette);
  return palette;
}

function zoneColor(type, height, x, z, target = surfaceColorA) {
  const palette = getTerrainPalette();
  target.copy(palette[type] || palette.plain);
  if ((type === 'mountains' || type === 'glacier') && height > 34) {
    target.lerp(snowSurfaceColor, THREE.MathUtils.smoothstep(height, 34, 72) * .58);
  }
  const fleck = valueNoise(x * .16, z * .16, activePlanet.seed + 43);
  return target.multiplyScalar(.92 + (fleck + 1) * .08);
}

function surfaceColor(height, x, z, side = false, region = getTerrainRegionAt(x, z)) {
  const rockLine = activePlanet.biome === 'glacier' ? 39 : activePlanet.biome === 'volcanic' ? 32 : 35;
  const color = zoneColor(region.type, height, x, z, surfaceColorA);
  if (region.blend && region.secondary) color.lerp(zoneColor(region.secondary.type, height, x, z, surfaceColorB), region.blend);
  if (height > rockLine || side) color.lerp(getTerrainPalette().mountains, side ? .72 : .5);
  if (activePlanet.biome === 'earthlike' && height > 61) color.lerp(snowSurfaceColor, THREE.MathUtils.smoothstep(height, 34, 72) * .56);
  const grain = valueNoise(x * .39, z * .39, activePlanet.seed + 97) * .55
    + valueNoise(x * .12, z * .12, activePlanet.seed + 43) * .45;
  return color.multiplyScalar(.94 + (grain + 1) * .1);
}

function seededRandom(seed) {
  let state = Math.abs(Math.floor(seed)) % 2147483647 || 1;
  return () => {
    state = state * 48271 % 2147483647;
    return (state - 1) / 2147483646;
  };
}

function makeResource(x, z, index, parent, chunkX, chunkZ) {
  const group = new THREE.Group();
  const material = new THREE.MeshStandardMaterial({
    color: activePlanet.crystal,
    emissive: activePlanet.crystal,
    emissiveIntensity: .72,
    roughness: .2,
    metalness: .23,
    transparent: true,
    opacity: .94
  });
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(.58, 0), material);
  crystal.scale.set(.73, 1.55, .72);
  crystal.position.y = .9;
  crystal.rotation.y = index * .83;
  crystal.castShadow = true;
  group.add(crystal);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.42, .62, .2, 6), new THREE.MeshStandardMaterial({ color: activePlanet.hill, roughness: .8 }));
  base.position.y = 0;
  group.add(base);
  const glow = new THREE.Mesh(new THREE.TorusGeometry(.8, .025, 5, 30), new THREE.MeshBasicMaterial({ color: activePlanet.crystal, transparent: true, opacity: .8 }));
  glow.rotation.x = Math.PI / 2;
  glow.position.y = -.08;
  group.add(glow);
  const groundY = terrainHeight(x, z);
  group.position.set(x - chunkX * CHUNK_SIZE, groundY + .12, z - chunkZ * CHUNK_SIZE);
  group.userData = {
    resource: true,
    id: `${activePlanet.id}:${x}:${z}`,
    index,
    worldX: x,
    worldZ: z,
    chunkKey: `${chunkX},${chunkZ}`,
    crystal,
    originalY: group.position.y,
    collected: false
  };
  parent.add(group);
  resources.push(group);
}

function makeCaveArch(group, cx, cz) {
  if (activePlanet.oceanWorld) return;
  const cave = getCaveProfile();
  if (cx !== Math.floor(cave.x / CHUNK_SIZE) || cz !== Math.floor((cave.z + cave.length * .5) / CHUNK_SIZE)) return;
  const segments = 22;
  const arcSegments = 14;
  const positions = [];
  const indices = [];
  for (let i = 0; i <= segments; i++) {
    const along = i / segments;
    const z = cave.z + 2.5 + along * (cave.length - 4);
    for (let j = 0; j <= arcSegments; j++) {
      const angle = j / arcSegments * Math.PI;
      const x = cave.x + Math.cos(angle) * cave.radius;
      const y = cave.floor + Math.sin(angle) * cave.radius;
      positions.push(x - cx * CHUNK_SIZE, y, z - cz * CHUNK_SIZE);
    }
  }
  for (let i = 0; i < segments; i++) {
    for (let j = 0; j < arcSegments; j++) {
      const a = i * (arcSegments + 1) + j;
      const b = a + arcSegments + 1;
      indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const roof = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
    color: activePlanet.rock,
    roughness: .96,
    side: THREE.DoubleSide,
    flatShading: true
  }));
  roof.castShadow = true;
  roof.receiveShadow = true;
  group.add(roof);

  const caveEnd = new THREE.Mesh(new THREE.CircleGeometry(cave.radius * .92, 24), new THREE.MeshBasicMaterial({
    color: 0x11151c,
    side: THREE.DoubleSide
  }));
  caveEnd.scale.set(1, .7, 1);
  caveEnd.position.set(cave.x - cx * CHUNK_SIZE, cave.floor + 2.4, cave.z + cave.length - cz * CHUNK_SIZE);
  group.add(caveEnd);
  const crystalMaterial = new THREE.MeshStandardMaterial({
    color: activePlanet.crystal,
    emissive: activePlanet.crystal,
    emissiveIntensity: .8,
    roughness: .2
  });
  for (let i = 0; i < 3; i++) {
    const deposit = new THREE.Mesh(new THREE.OctahedronGeometry(.42 + i * .12, 0), crystalMaterial);
    deposit.position.set(cave.x + (i - 1) * 2.2 - cx * CHUNK_SIZE, cave.floor + 1.8, cave.z + cave.length * (.45 + i * .08) - cz * CHUNK_SIZE);
    deposit.rotation.z = .24 * i;
    group.add(deposit);
  }
  const glow = new THREE.PointLight(activePlanet.crystal, 1.5, 11);
  glow.position.set(cave.x - cx * CHUNK_SIZE, cave.floor + 3, cave.z + cave.length * .55 - cz * CHUNK_SIZE);
  group.add(glow);
}

function makeLandmark(group, cx, cz, random) {
  const x = 2 + random() * (CHUNK_SIZE - 4);
  const z = 2 + random() * (CHUNK_SIZE - 4);
  const wx = cx * CHUNK_SIZE + x;
  const wz = cz * CHUNK_SIZE + z;
  if (Math.hypot(wx, wz + 8) < 14 || (activePlanet.hasWater && Math.hypot(wx - 2, wz + 38) < 28)) return;
  const y = terrainHeight(wx, wz);
  const size = 3 + random() * 7;
  const material = new THREE.MeshStandardMaterial({
    color: activePlanet.rock,
    roughness: .92,
    flatShading: true
  });
  const landmark = new THREE.Group();
  landmark.position.set(x, y, z);
  const style = Math.floor(random() * 4);
  if (style === 0) {
    const pillarCount = 2 + Math.floor(random() * 4);
    for (let i = 0; i < pillarCount; i++) {
      const height = size * (.75 + random() * 1.7);
      const pillar = new THREE.Mesh(new THREE.CylinderGeometry(size * (.1 + random() * .08), size * (.2 + random() * .12), height, 5 + Math.floor(random() * 4)), material);
      pillar.position.set((random() - .5) * size * 1.3, height * .48, (random() - .5) * size * 1.3);
      pillar.rotation.z = (random() - .5) * .22;
      pillar.rotation.x = (random() - .5) * .18;
      pillar.castShadow = true;
      landmark.add(pillar);
    }
  } else if (style === 1) {
    const arch = new THREE.Mesh(new THREE.TorusGeometry(size * .45, size * .12, 7, 14, Math.PI), material);
    arch.position.y = size * .52;
    arch.rotation.z = Math.PI;
    arch.castShadow = true;
    landmark.add(arch);
    const base = new THREE.Mesh(new THREE.DodecahedronGeometry(size * .28, 0), material);
    base.position.set(0, size * .08, 0);
    landmark.add(base);
  } else if (style === 2) {
    const mesa = new THREE.Mesh(new THREE.CylinderGeometry(size * .62, size * .9, size * .72, 7), material);
    mesa.position.y = size * .36;
    mesa.castShadow = true;
    landmark.add(mesa);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(size * .55, size * .66, size * .2, 7), material);
    cap.position.y = size * .82;
    landmark.add(cap);
  } else {
    for (let i = 0; i < 4; i++) {
      const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(size * (.18 + random() * .22), 0), new THREE.MeshStandardMaterial({
        color: activePlanet.crystal,
        emissive: activePlanet.crystal,
        emissiveIntensity: activePlanet.biome === 'jelly' || activePlanet.biome === 'exotic' ? .55 : .16,
        roughness: .24,
        flatShading: true
      }));
      crystal.position.set((random() - .5) * size, size * (.28 + random() * .38), (random() - .5) * size);
      crystal.rotation.set(random(), random(), random());
      crystal.castShadow = true;
      landmark.add(crystal);
    }
  }
  landmark.scale.set(.8 + random() * .65, .8 + random() * .8, .8 + random() * .65);
  group.add(landmark);
}

function makeFloatingIsland(group, cx, cz, random) {
  if (activePlanet.biome === 'gas' || random() > .075) return;
  const x = 2 + random() * (CHUNK_SIZE - 4);
  const z = 2 + random() * (CHUNK_SIZE - 4);
  const wx = cx * CHUNK_SIZE + x;
  const wz = cz * CHUNK_SIZE + z;
  if (Math.hypot(wx, wz + 8) < 20) return;
  const size = 3.2 + random() * 3.8;
  const altitude = terrainHeight(wx, wz) + 32 + random() * 34;
  const island = new THREE.Group();
  island.position.set(x, altitude, z);
  const massGeometry = new THREE.IcosahedronGeometry(size, 2);
  const points = massGeometry.attributes.position;
  const colors = [];
  const vertexColor = new THREE.Color();
  const rockColor = new THREE.Color(activePlanet.rock);
  const hillColor = new THREE.Color(activePlanet.hill);
  const darkColor = new THREE.Color(activePlanet.dark);
  for (let i = 0; i < points.count; i++) {
    const px = points.getX(i), y = points.getY(i), pz = points.getZ(i);
    const roughness = .9 + hash2(px * 7 + i, pz * 11 - y, activePlanet.seed) * .2;
    points.setX(i, points.getX(i) * roughness);
    points.setZ(i, points.getZ(i) * roughness);
    points.setY(i, y * (y > 0 ? .42 : 1.18) * roughness);
    vertexColor.copy(rockColor);
    if (y > .08) vertexColor.lerp(hillColor, THREE.MathUtils.smoothstep(y, .08, .68) * .76);
    else vertexColor.lerp(darkColor, THREE.MathUtils.smoothstep(-y, .12, .9) * .35);
    vertexColor.multiplyScalar(.84 + hash2(i * .7, y * 19 + pz, activePlanet.seed + 211) * .28);
    colors.push(vertexColor.r, vertexColor.g, vertexColor.b);
  }
  points.needsUpdate = true;
  massGeometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  massGeometry.computeVertexNormals();
  const rock = new THREE.Mesh(massGeometry, new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: .9,
    vertexColors: true
  }));
  rock.castShadow = true;
  rock.receiveShadow = true;
  island.add(rock);
  const crown = new THREE.Mesh(new THREE.SphereGeometry(size * .68, 24, 14), new THREE.MeshStandardMaterial({
    color: activePlanet.ground,
    roughness: .96,
  }));
  crown.scale.y = .17;
  crown.position.y = size * .28;
  island.add(crown);
  for (let i = 0; i < 3; i++) {
    const tuft = new THREE.Mesh(shared.treeCrown, new THREE.MeshStandardMaterial({ color: activePlanet.hill, roughness: .86 }));
    tuft.scale.set(.65 + random() * .5, .45 + random() * .45, .6 + random() * .5);
    tuft.position.set((random() - .5) * size * .8, size * .46, (random() - .5) * size * .8);
    island.add(tuft);
  }
  const spireMaterial = new THREE.MeshStandardMaterial({ color: activePlanet.rock, roughness: .94 });
  const spireCount = 2 + Math.floor(random() * 3);
  for (let i = 0; i < spireCount; i++) {
    const length = size * (.38 + random() * .6);
    const spire = new THREE.Mesh(new THREE.ConeGeometry(size * (.08 + random() * .08), length, 8), spireMaterial);
    spire.position.set((random() - .5) * size * .8, -size * .72 - length * .35, (random() - .5) * size * .8);
    spire.rotation.x = Math.PI + (random() - .5) * .3;
    spire.rotation.z = (random() - .5) * .28;
    spire.castShadow = true;
    island.add(spire);
  }
  const fallLength = Math.max(12, altitude - terrainHeight(wx, wz) - size * .5);
  const fall = new THREE.Mesh(new THREE.CylinderGeometry(.08, .36, fallLength, 7), new THREE.MeshBasicMaterial({
    color: activePlanet.waterColor || activePlanet.light,
    transparent: true,
    opacity: .24,
    depthWrite: false
  }));
  fall.position.y = -fallLength * .5 - size * .35;
  island.add(fall);
  island.userData.floatPhase = random() * Math.PI * 2;
  island.userData.baseY = altitude;
  group.add(island);
  floatingIslands.push(island);
}

function buildVoxelChunk(cx, cz) {
  const group = new THREE.Group();
  group.position.set(cx * CHUNK_SIZE, 0, cz * CHUNK_SIZE);
  const positions = [], colors = [], uvs = [];
  const materialIndices = terrainMaterials.map(() => []);
  const stride = TERRAIN_SUBDIVISIONS + 1;
  const sampleStep = CHUNK_SIZE / TERRAIN_SUBDIVISIONS;
  for (let ix = 0; ix <= TERRAIN_SUBDIVISIONS; ix++) {
    for (let iz = 0; iz <= TERRAIN_SUBDIVISIONS; iz++) {
      const x = ix * sampleStep;
      const z = iz * sampleStep;
      const worldX = cx * CHUNK_SIZE + x, worldZ = cz * CHUNK_SIZE + z;
      const height = terrainHeight(worldX, worldZ);
      const region = getTerrainRegionAt(worldX, worldZ);
      const color = surfaceColor(height, worldX, worldZ, false, region);
      positions.push(x, height, z);
      colors.push(color.r, color.g, color.b);
      uvs.push(worldX / 24, worldZ / 24);
    }
  }
  for (let ix = 0; ix < TERRAIN_SUBDIVISIONS; ix++) {
    for (let iz = 0; iz < TERRAIN_SUBDIVISIONS; iz++) {
      const x = ix * sampleStep;
      const z = iz * sampleStep;
      const region = getTerrainRegionAt(cx * CHUNK_SIZE + x + sampleStep * .5, cz * CHUNK_SIZE + z + sampleStep * .5);
      const materialIndex = Math.max(0, terrainMaterials.indexOf(region.material));
      const indices = materialIndices[materialIndex];
      const a = ix * stride + iz;
      const b = (ix + 1) * stride + iz;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, d, b, b, d, c);
    }
  }
  const indices = [];
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  for (let materialIndex = 0; materialIndex < materialIndices.length; materialIndex++) {
    const bucket = materialIndices[materialIndex];
    if (!bucket.length) continue;
    geometry.addGroup(indices.length, bucket.length, materialIndex);
    indices.push(...bucket);
  }
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const terrain = new THREE.Mesh(geometry, getTerrainMaterials());
  terrain.castShadow = true;
  terrain.receiveShadow = true;
  group.add(terrain);
  makeCaveArch(group, cx, cz);
  decorateChunk(group, cx, cz);
  makeRegionalFeatures(group, cx, cz);
  const resourcesInChunk = [];
  const fixedSites = [
    { x: -9, z: -17, cx: -1, cz: -2 },
    { x: 9, z: -20, cx: 0, cz: -2 },
    { x: 2, z: 22, cx: 0, cz: 1 }
  ];
  for (const site of fixedSites) {
    if (site.cx === cx && site.cz === cz) resourcesInChunk.push([site.x, site.z]);
  }
  const cave = getCaveProfile();
  for (let i = 0; !activePlanet.oceanWorld && i < 3; i++) {
    const x = Math.round(cave.x + (i - 1) * 2.2);
    const z = Math.round(cave.z + cave.length * (.4 + i * .08));
    if (Math.floor(x / CHUNK_SIZE) === cx && Math.floor(z / CHUNK_SIZE) === cz) resourcesInChunk.push([x, z]);
  }
  const random = seededRandom((cx + 913) * 73856093 ^ (cz + 229) * 19349663 ^ Math.floor(activePlanet.seed * 1000));
  if (random() > .35) {
    for (let i = 0; i < 1 + (random() > .74 ? 1 : 0); i++) {
      const x = cx * CHUNK_SIZE + 1 + Math.floor(random() * (CHUNK_SIZE - 2));
      const z = cz * CHUNK_SIZE + 1 + Math.floor(random() * (CHUNK_SIZE - 2));
      if (Math.hypot(x, z + 8) > 10 && resourcesInChunk.every(([rx, rz]) => Math.hypot(x - rx, z - rz) > 7)) resourcesInChunk.push([x, z]);
    }
  }
  resourcesInChunk.forEach(([x, z], index) => {
    const id = `${activePlanet.id}:${x}:${z}`;
    if (!collected.has(id)) makeResource(x, z, index, group, cx, cz);
  });
  if ((cx === 0 && cz === 0) || random() > .7) {
    const lx = cx === 0 && cz === 0 ? 11 : 2 + Math.floor(random() * 12);
    const lz = cx === 0 && cz === 0 ? 10 : 2 + Math.floor(random() * 12);
    makeCreature(lx, lz, Math.floor(random() * 3), random(), group, cx, cz);
  }
  world.add(group);
  terrainChunks.set(`${cx},${cz}`, group);
}

function makeRiver() {
  const river = getRiverProfile();
  if (!river || activePlanet.oceanWorld) return;
  const positions = [];
  const indices = [];
  for (let i = 0; i < river.points.length; i++) {
    const point = river.points[i];
    const before = river.points[Math.max(0, i - 1)];
    const after = river.points[Math.min(river.points.length - 1, i + 1)];
    const direction = new THREE.Vector2(after.x - before.x, after.z - before.z).normalize();
    const sideX = -direction.y, sideZ = direction.x;
    const y = terrainHeight(point.x, point.z) + .11;
    positions.push(point.x + sideX * river.width, y, point.z + sideZ * river.width);
    positions.push(point.x - sideX * river.width, y, point.z - sideZ * river.width);
    if (i < river.points.length - 1) {
      const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
      indices.push(a, c, b, b, c, d);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const material = new THREE.MeshPhysicalMaterial({
    color: activePlanet.waterColor || activePlanet.light,
    emissive: activePlanet.biome === 'jelly' ? activePlanet.crystal : 0x000000,
    emissiveIntensity: activePlanet.biome === 'jelly' ? .14 : 0,
    transparent: true,
    opacity: .88,
    roughness: .14,
    metalness: .035,
    ior: 1.333,
    clearcoat: 1,
    clearcoatRoughness: .08,
    side: THREE.DoubleSide,
    depthWrite: false
  });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.receiveShadow = true;
  world.add(mesh);
  animatedWater.push({
    mesh,
    phase: activePlanet.seed * .031,
    flow: true,
    baseHeights: positions.filter((_, index) => index % 3 === 1)
  });
}

function makeWater() {
  if (activePlanet.oceanWorld) {
    waterSurfaceLevel = 18;
    const geometry = new THREE.PlaneGeometry(240, 240, 48, 48);
    const ocean = new THREE.Mesh(geometry, new THREE.MeshPhysicalMaterial({
      color: activePlanet.waterColor || 0x4e9e9c,
      emissive: activePlanet.biome === 'jelly' ? activePlanet.crystal : 0x000000,
      emissiveIntensity: activePlanet.biome === 'jelly' ? .16 : .02,
      transparent: true,
      opacity: .84,
      roughness: .12,
      metalness: .03,
      ior: 1.333,
      clearcoat: 1,
      clearcoatRoughness: .06,
      side: THREE.DoubleSide,
      depthWrite: false
    }));
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.set(player.x, waterSurfaceLevel, player.z);
    ocean.receiveShadow = true;
    world.add(ocean);
    animatedWater.push({ mesh: ocean, phase: activePlanet.seed * .017, surface: true, follow: true, baseScale: ocean.scale.clone() });
    return;
  }
  const level = terrainHeight(2, -38) + 3;
  waterSurfaceLevel = level;
  const waterGeometry = new THREE.CircleGeometry(1, 72);
  const waterPositions = waterGeometry.attributes.position;
  for (let i = 1; i < waterPositions.count; i++) {
    const x = waterPositions.getX(i), y = waterPositions.getY(i);
    const angle = Math.atan2(y, x);
    const edge = .9 + hash2(Math.cos(angle) * 51, Math.sin(angle) * 51, activePlanet.seed + 401) * .1;
    waterPositions.setXY(i, x * edge, y * edge);
  }
  waterPositions.needsUpdate = true;
  waterGeometry.computeVertexNormals();
  const water = new THREE.Mesh(
    waterGeometry,
    new THREE.MeshPhysicalMaterial({
      color: activePlanet.waterColor || 0x4e9e9c,
      emissive: activePlanet.biome === 'jelly' ? activePlanet.crystal : 0x000000,
      emissiveIntensity: activePlanet.biome === 'jelly' ? .16 : 0,
      transparent: true,
      opacity: .88,
      roughness: .13,
      metalness: .04,
      ior: 1.333,
      clearcoat: 1,
      clearcoatRoughness: .08,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  water.rotation.x = -Math.PI / 2;
  water.scale.set(24, 18, 1);
  water.position.set(2, level, -38);
  water.receiveShadow = true;
  world.add(water);
  animatedWater.push({ mesh: water, phase: activePlanet.seed * .017, baseScale: water.scale.clone(), surface: true });
  for (let i = 0; i < 5; i++) {
    const ripple = new THREE.Mesh(
      new THREE.TorusGeometry(1 + i * .8, .025, 5, 64),
      new THREE.MeshBasicMaterial({ color: activePlanet.light, transparent: true, opacity: .13, depthWrite: false })
    );
    ripple.rotation.x = Math.PI / 2;
    ripple.scale.set(3.2, 1.8, 1);
    ripple.position.set(-5 + i * 2.4, level + .06, -38 + (i % 2) * 2);
    world.add(ripple);
    animatedWater.push({ mesh: ripple, phase: i * 1.3, baseScale: ripple.scale.clone(), surface: false });
  }
}

function decorateChunk(group, cx, cz) {
  const random = seededRandom((cx + 197) * 83492791 ^ (cz + 613) * 297121507 ^ Math.floor(activePlanet.seed * 1000));
  const chunkDistance = Math.hypot((cx + .5) * CHUNK_SIZE - player.x, (cz + .5) * CHUNK_SIZE - player.z);
  const detailScale = 1 - .68 * THREE.MathUtils.smoothstep(chunkDistance, 30, (VIEW_RADIUS + .5) * CHUNK_SIZE);
  const grassDensityByBiome = {
    earthlike: 190, volcanic: 78, glacier: 105, sponge: 120, jelly: 112, gas: 0,
    desert: 48, toxic: 155, radioactive: 82, marsh: 205, barren: 12, exotic: 96
  };
  const grassDensity = grassDensityByBiome[activePlanet.biome] === undefined ? 100 : grassDensityByBiome[activePlanet.biome];
  const grassCount = grassDensity ? Math.round((grassDensity + random() * Math.max(8, grassDensity * .24)) * detailScale) : 0;
  const grassMaterial = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: .92,
    flatShading: true,
    emissive: activePlanet.biome === 'jelly' ? activePlanet.crystal : 0x000000,
    emissiveIntensity: activePlanet.biome === 'jelly' ? .18 : 0
  });
  const grass = new THREE.InstancedMesh(shared.grassBlade, grassMaterial, grassCount);
  const matrix = new THREE.Matrix4();
  const quaternion = new THREE.Quaternion();
  const position = new THREE.Vector3();
  const scale = new THREE.Vector3();
  const bladeColor = new THREE.Color();
  const grassPalette = activePlanet.biome === 'volcanic'
    ? [0x8d5544, 0xc37d54, 0xe4ad70]
    : activePlanet.biome === 'glacier'
      ? [0x668d9a, 0x9fc8c8, 0xd1e4dc]
      : activePlanet.biome === 'jelly'
        ? [0x7d5caa, 0xc174b5, 0xef9acb]
        : activePlanet.biome === 'sponge'
          ? [0x91746c, 0xc2a17b, 0xdec795]
          : activePlanet.biome === 'toxic'
            ? [0x687d4d, 0x9ca85e, 0xc5c966]
            : activePlanet.biome === 'radioactive'
              ? [0x68774c, 0xa2b264, 0xc4e277]
              : activePlanet.biome === 'marsh'
                ? [0x426b56, 0x699170, 0x9ab07a]
                : activePlanet.biome === 'barren'
                  ? [0x716b69, 0x8c8178, 0xa19685]
                  : activePlanet.biome === 'exotic'
                    ? [0x775da0, 0xb278b3, 0xd79fd1]
          : activePlanet.biome === 'gas'
            ? [0xaeb8c3, 0xd1d7d9, 0xe9dfca]
            : activePlanet.biome === 'desert'
              ? [0x9f704d, 0xc6915a, 0xe2bb7b]
              : [0x56834e, 0x88aa60, 0xc3b56f];
  for (let i = 0; i < grassCount; i++) {
    const x = 1 + random() * (CHUNK_SIZE - 2);
    const z = 1 + random() * (CHUNK_SIZE - 2);
    const wx = cx * CHUNK_SIZE + x, wz = cz * CHUNK_SIZE + z;
    const bladeHeight = .12 + random() * .3;
    position.set(x, terrainHeight(wx, wz) + bladeHeight * .45, z);
    quaternion.setFromEuler(new THREE.Euler((random() - .5) * .5, random() * Math.PI * 2, (random() - .5) * .5));
    const cave = getCaveProfile();
    const inWater = activePlanet.hasWater && Math.hypot(wx - 2, wz + 38) < 29;
    const inCave = Math.abs(wx - cave.x) < cave.radius + 3 && wz > cave.z && wz < cave.z + cave.length;
    if (Math.hypot(wx, wz - 5) < 8 || Math.hypot(wx, wz + 8) < 7 || inWater || inCave) scale.set(0, 0, 0);
    else scale.set(.65 + random() * .4, bladeHeight, .65 + random() * .4);
    matrix.compose(position, quaternion, scale);
    grass.setMatrixAt(i, matrix);
    bladeColor.setHex(grassPalette[Math.floor(random() * grassPalette.length)]).multiplyScalar(.82 + random() * .32);
    grass.setColorAt(i, bladeColor);
  }
  grass.instanceMatrix.needsUpdate = true;
  group.add(grass);

  const stoneDensity = { earthlike: 28, volcanic: 48, glacier: 34, sponge: 42, jelly: 32, gas: 0, desert: 62, toxic: 36, radioactive: 52, marsh: 22, barren: 72, exotic: 38 }[activePlanet.biome];
  const stoneCount = Math.round((stoneDensity === undefined ? 28 : stoneDensity) * detailScale);
  if (stoneCount) {
    const stoneMaterial = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .94, flatShading: true });
    const stones = new THREE.InstancedMesh(shared.smallSphere, stoneMaterial, stoneCount);
    for (let i = 0; i < stoneCount; i++) {
      const x = 1 + random() * (CHUNK_SIZE - 2);
      const z = 1 + random() * (CHUNK_SIZE - 2);
      const wx = cx * CHUNK_SIZE + x, wz = cz * CHUNK_SIZE + z;
      const cave = getCaveProfile();
      const submerged = activePlanet.hasWater && Math.hypot(wx - 2, wz + 38) < 28;
      if (submerged || Math.hypot(wx, wz - 5) < 8
        || (Math.abs(wx - cave.x) < cave.radius + 3 && wz > cave.z && wz < cave.z + cave.length)
        || Math.abs(terrainHeight(wx + 1, wz) - terrainHeight(wx - 1, wz)) > 5) {
        matrix.makeScale(0, 0, 0);
        stones.setMatrixAt(i, matrix);
        continue;
      }
      const size = .07 + random() * .24;
      position.set(x, terrainHeight(wx, wz) + size * .4, z);
      quaternion.setFromEuler(new THREE.Euler(random() * .5, random() * Math.PI * 2, random() * .5));
      scale.set(size * (1 + random()), size * (.45 + random() * .6), size * (1 + random()));
      matrix.compose(position, quaternion, scale);
      stones.setMatrixAt(i, matrix);
      bladeColor.setHex([activePlanet.rock, activePlanet.hill, activePlanet.ground][Math.floor(random() * 3)])
        .multiplyScalar(.78 + random() * .38);
      stones.setColorAt(i, bladeColor);
    }
    stones.instanceMatrix.needsUpdate = true;
    group.add(stones);
  }

  if (activePlanet.biome === 'volcanic' && random() > .58) {
    const lava = new THREE.Mesh(
      new THREE.CircleGeometry(1, 16),
      new THREE.MeshBasicMaterial({ color: activePlanet.crystal, transparent: true, opacity: .78, depthWrite: false })
    );
    const x = 2 + random() * (CHUNK_SIZE - 4);
    const z = 2 + random() * (CHUNK_SIZE - 4);
    lava.rotation.x = -Math.PI / 2;
    lava.scale.set(.7 + random() * 1.5, .45 + random() * .8, 1);
    lava.position.set(x, terrainHeight(cx * CHUNK_SIZE + x, cz * CHUNK_SIZE + z) + .08, z);
    group.add(lava);
  }
  const treeRange = {
    gas: [0, 0], barren: [0, 1], desert: [1, 2], volcanic: [1, 3],
    glacier: [1, 3], marsh: [3, 6], toxic: [2, 5], radioactive: [1, 3],
    exotic: [1, 3]
  }[activePlanet.biome] || [1, 4];
  const count = Math.round((treeRange[0] + Math.floor(random() * (treeRange[1] - treeRange[0] + 1))) * detailScale);
  const trunkMat = new THREE.MeshStandardMaterial({
    color: activePlanet.biome === 'volcanic' ? 0x735145 : activePlanet.biome === 'glacier' ? 0x718c9a : activePlanet.biome === 'jelly' ? 0x54477e : activePlanet.biome === 'desert' ? 0x796044 : activePlanet.biome === 'toxic' || activePlanet.biome === 'marsh' ? 0x4f5c46 : activePlanet.biome === 'radioactive' ? 0x525a43 : activePlanet.biome === 'barren' ? 0x65605b : 0x594a3e,
    roughness: .95
  });
  const foliage = activePlanet.biome === 'volcanic'
    ? [0xb87850, 0xcb8956, 0xe0a26d]
    : activePlanet.biome === 'glacier'
      ? [0x689ba7, 0x83b4bd, 0xa2c8c8]
      : activePlanet.biome === 'jelly'
        ? [0x805cae, 0xb878bd, 0xe197d0]
        : activePlanet.biome === 'sponge'
          ? [0x987c70, 0xc0a17a, 0xd9bf90]
          : activePlanet.biome === 'toxic'
            ? [0x7b9654, 0xa6ad62, 0xc3bb70]
            : activePlanet.biome === 'radioactive'
              ? [0x819351, 0xa9b866, 0xc0d278]
              : activePlanet.biome === 'marsh'
                ? [0x58785d, 0x78966d, 0x9aab7a]
                : activePlanet.biome === 'barren'
                  ? [0x77716b, 0x8e8379, 0xa2978b]
                  : activePlanet.biome === 'exotic'
                    ? [0x805cae, 0xb878bd, 0xe197d0]
          : activePlanet.biome === 'desert'
            ? [0x9c704f, 0xc28b5b, 0xd7ab70]
            : [0x5f8954, 0x79a35d, 0x93ad6c];
  const leafMaterials = foliage.map(color => new THREE.MeshStandardMaterial({ color, roughness: .88 }));
  for (let i = 0; i < count; i++) {
    const x = 1 + Math.floor(random() * (CHUNK_SIZE - 2));
    const z = 1 + Math.floor(random() * (CHUNK_SIZE - 2));
    const wx = cx * CHUNK_SIZE + x, wz = cz * CHUNK_SIZE + z;
    const cave = getCaveProfile();
    if (Math.hypot(wx, wz - 5) < 24 || Math.hypot(wx, wz + 8) < 12 || terrainHeight(wx, wz) > 66
      || (Math.abs(wx - cave.x) < cave.radius + 3 && wz > cave.z && wz < cave.z + cave.length)
      || random() < .16) continue;
    const height = terrainHeight(wx, wz);
    const plant = new THREE.Group();
    plant.position.set(x, height, z);
    const trunkHeight = 2.4 + random() * 3.2;
    const trunk = new THREE.Mesh(shared.treeTrunk, trunkMat);
    trunk.scale.set(.7 + random() * .35, trunkHeight, .7 + random() * .35);
    trunk.position.y = trunkHeight * .5;
    plant.add(trunk);
    const crownCount = activePlanet.biome === 'glacier' ? 2 : 3;
    for (let crownIndex = 0; crownIndex < crownCount; crownIndex++) {
      const spread = crownIndex === crownCount - 1 ? .85 : 1.15;
      const crown = new THREE.Mesh(shared.treeCrown, leafMaterials[Math.floor(random() * leafMaterials.length)]);
      crown.scale.set(spread, .75 + random() * .8, spread);
      const crownX = (random() - .5) * .4;
      const crownY = trunkHeight * (.56 + crownIndex * .16);
      const crownZ = (random() - .5) * .4;
      crown.position.set(crownX, crownY, crownZ);
      crown.rotation.set(random() * .4, random() * Math.PI * 2, random() * .4);
      plant.add(crown);
      for (let lobeIndex = 0; lobeIndex < 3; lobeIndex++) {
        const angle = lobeIndex * Math.PI * 2 / 3 + random() * .5;
        const lobe = new THREE.Mesh(shared.sphere, leafMaterials[Math.floor(random() * leafMaterials.length)]);
        lobe.scale.set(spread * .48, .48 + random() * .18, spread * .48);
        lobe.position.set(crownX + Math.cos(angle) * spread * .48, crownY + (random() - .5) * .36, crownZ + Math.sin(angle) * spread * .48);
        plant.add(lobe);
      }
    }
    plant.scale.setScalar(.78 + random() * .66);
    plant.userData.windPhase = random() * Math.PI * 2;
    windPlants.push(plant);
    if (['jelly', 'radioactive', 'exotic'].includes(activePlanet.biome)) {
      const shard = new THREE.Mesh(new THREE.OctahedronGeometry(.35 + random() * .35), new THREE.MeshStandardMaterial({
        color: activePlanet.crystal,
        emissive: activePlanet.crystal,
        emissiveIntensity: .28,
        roughness: .28
      }));
      shard.position.set(.28, .55, .25);
      shard.rotation.z = .3;
      plant.add(shard);
    }
    group.add(plant);
  }
  if (detailScale > .38 && random() > .83) makeLandmark(group, cx, cz, random);
  makeFloatingIsland(group, cx, cz, random);
}

function makeRegionalWater(group, region, cx, cz, type) {
  const radius = region.radius * (type === 'ocean' ? .74 : .43);
  const geometry = new THREE.CircleGeometry(radius, 40);
  const positions = geometry.attributes.position;
  for (let i = 1; i < positions.count; i++) {
    const angle = Math.atan2(positions.getY(i), positions.getX(i));
    const edge = .86 + hash2(Math.cos(angle) * 67, Math.sin(angle) * 67, activePlanet.seed + region.centerX + region.centerZ) * .14;
    positions.setXY(i, positions.getX(i) * edge, positions.getY(i) * edge);
  }
  positions.needsUpdate = true;
  geometry.computeVertexNormals();
  const isLava = type === 'lavapool';
  const isIce = type === 'icepool';
  const material = isLava
    ? new THREE.MeshStandardMaterial({
      color: activePlanet.crystal,
      emissive: activePlanet.crystal,
      emissiveIntensity: 1.6,
      roughness: .32,
      side: THREE.DoubleSide
    })
    : new THREE.MeshPhysicalMaterial({
      color: isIce ? activePlanet.light : activePlanet.waterColor || 0x4e9e9c,
      emissive: isIce ? activePlanet.light : activePlanet.biome === 'jelly' ? activePlanet.crystal : 0x000000,
      emissiveIntensity: isIce ? .12 : activePlanet.biome === 'jelly' ? .18 : .02,
      transparent: !isIce,
      opacity: isIce ? .94 : .88,
      roughness: isIce ? .16 : .12,
      metalness: isIce ? .04 : .12,
      ior: 1.333,
      clearcoat: .85,
      clearcoatRoughness: .08,
      side: THREE.DoubleSide,
      depthWrite: isIce
    });
  const surface = new THREE.Mesh(geometry, material);
  surface.rotation.x = -Math.PI / 2;
  surface.scale.y = .82;
  surface.position.set(region.centerX - cx * CHUNK_SIZE, isLava ? 14.2 : isIce ? 11.6 : 11.2, region.centerZ - cz * CHUNK_SIZE);
  surface.receiveShadow = true;
  group.add(surface);
  if (isLava || isIce) {
    const rim = new THREE.Mesh(
      new THREE.TorusGeometry(radius * .88, isLava ? .7 : .38, 6, 48),
      new THREE.MeshStandardMaterial({
        color: isLava ? activePlanet.rock : 0xd7f0f3,
        roughness: isLava ? .95 : .35,
        emissive: isLava ? activePlanet.crystal : 0x000000,
        emissiveIntensity: isLava ? .12 : 0
      })
    );
    rim.rotation.x = Math.PI / 2;
    rim.position.copy(surface.position);
    rim.position.y += .08;
    group.add(rim);
  }
}

function makeRegionalRiver(group, region, cx, cz) {
  const positions = [];
  const indices = [];
  const width = 1.5 + hash2(region.centerX, region.centerZ, activePlanet.seed + 2519) * .8;
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    const z = region.centerZ - 43 + t * 86;
    const x = region.centerX + Math.sin((z - region.centerZ) * .065) * 10;
    const directionX = Math.cos((z - region.centerZ) * .065) * .65;
    const sideLength = Math.hypot(directionX, 1) || 1;
    const sideX = 1 / sideLength;
    const sideZ = -directionX / sideLength;
    const y = terrainHeight(x, z) + .1;
    positions.push(x + sideX * width - cx * CHUNK_SIZE, y, z + sideZ * width - cz * CHUNK_SIZE);
    positions.push(x - sideX * width - cx * CHUNK_SIZE, y, z - sideZ * width - cz * CHUNK_SIZE);
  }
  for (let i = 0; i < 14; i++) {
    const a = i * 2, b = a + 1, c = a + 2, d = a + 3;
    indices.push(a, c, b, b, c, d);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  group.add(new THREE.Mesh(geometry, new THREE.MeshPhysicalMaterial({
    color: activePlanet.waterColor || 0x4e9e9c,
    emissive: activePlanet.biome === 'jelly' ? activePlanet.crystal : 0x000000,
    emissiveIntensity: activePlanet.biome === 'jelly' ? .12 : .01,
    transparent: true,
    opacity: .88,
    roughness: .13,
    metalness: .1,
    ior: 1.333,
    clearcoat: 1,
    clearcoatRoughness: .08,
    side: THREE.DoubleSide,
    depthWrite: false
  })));
}

function makeRegionalCave(group, region, cx, cz) {
  const entranceZ = region.centerZ + 24;
  const entranceY = terrainHeight(region.centerX, entranceZ) + 1.2;
  const opening = new THREE.Mesh(new THREE.CircleGeometry(5.2, 24), new THREE.MeshBasicMaterial({
    color: 0x10131a,
    side: THREE.DoubleSide
  }));
  opening.position.set(region.centerX - cx * CHUNK_SIZE, entranceY, entranceZ - cz * CHUNK_SIZE);
  group.add(opening);
  const arch = new THREE.Mesh(new THREE.TorusGeometry(5.1, .95, 8, 24, Math.PI), new THREE.MeshStandardMaterial({
    color: activePlanet.rock,
    roughness: .98,
    flatShading: true
  }));
  arch.position.copy(opening.position);
  arch.position.y += 1.4;
  arch.castShadow = true;
  group.add(arch);
  const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(.65, 0), new THREE.MeshStandardMaterial({
    color: activePlanet.crystal,
    emissive: activePlanet.crystal,
    emissiveIntensity: .72,
    roughness: .25
  }));
  crystal.position.set(region.centerX + 3 - cx * CHUNK_SIZE, entranceY - 1.5, entranceZ - 2 - cz * CHUNK_SIZE);
  group.add(crystal);
}

function makeRegionalFeatures(group, cx, cz) {
  const size = 112;
  const minCellX = Math.floor((cx * CHUNK_SIZE - size) / size);
  const maxCellX = Math.floor(((cx + 1) * CHUNK_SIZE + size) / size);
  const minCellZ = Math.floor((cz * CHUNK_SIZE - size) / size);
  const maxCellZ = Math.floor(((cz + 1) * CHUNK_SIZE + size) / size);
  for (let cellX = minCellX; cellX <= maxCellX; cellX++) {
    for (let cellZ = minCellZ; cellZ <= maxCellZ; cellZ++) {
      const region = getTerrainRegionCell(cellX, cellZ);
      if (Math.floor(region.centerX / CHUNK_SIZE) !== cx || Math.floor(region.centerZ / CHUNK_SIZE) !== cz) continue;
      if (getTerrainRegionAt(region.centerX, region.centerZ).id !== region.id) continue;
      if (region.type === 'river') makeRegionalRiver(group, region, cx, cz);
      else if (['ocean', 'waterpool', 'icepool', 'lavapool'].includes(region.type)) makeRegionalWater(group, region, cx, cz, region.type);
      else if (region.type === 'cave') makeRegionalCave(group, region, cx, cz);
    }
  }
}

function makeCreature(x, z, kind, seed, parent, chunkX, chunkZ) {
  const species = ({
    earthlike: ['Mossback', 'Lantern fox', 'Cloud ray'],
    volcanic: ['Ember grazer', 'Ash skitter', 'Cinder ray'],
    glacier: ['Snowback', 'Ice fox', 'Aurora ray'],
    sponge: ['Porous grazer', 'Spore crawler', 'Puff ray'],
    jelly: ['Lumen drifter', 'Ribbon grazer', 'Glow ray'],
    gas: ['Cloud grazer', 'Stratus skipper', 'Mist ray'],
    desert: ['Dune grazer', 'Glass fox', 'Sun ray'],
    toxic: ['Sporeback', 'Mire crawler', 'Muck ray'],
    radioactive: ['Ion grazer', 'Rad skitter', 'Halo ray'],
    marsh: ['Bogback', 'Reed fox', 'Marsh ray'],
    barren: ['Stoneback', 'Dust skitter', 'Pale ray'],
    exotic: ['Prism grazer', 'Mirror fox', 'Spectrum ray']
  }[activePlanet.biome] || ['Mossback', 'Lantern fox', 'Cloud ray'])[kind];
  const colors = activePlanet.biome === 'volcanic'
    ? [0xe29b68, 0x9e7898, 0xf0c27b]
    : activePlanet.biome === 'glacier'
      ? [0x9fc9d3, 0x9baddb, 0xc5e6e2]
      : activePlanet.biome === 'jelly'
        ? [0xd38bd5, 0x91c3ef, 0xf2a4d5]
        : activePlanet.biome === 'sponge'
          ? [0xc6a276, 0xb48ba8, 0x9eaa83]
          : activePlanet.biome === 'gas'
            ? [0xd6d2c8, 0x99b7c8, 0xe4c898]
            : activePlanet.biome === 'desert'
              ? [0xd69b65, 0xb87f63, 0xe8c17d]
              : activePlanet.biome === 'toxic'
                ? [0xc4d074, 0x91b279, 0xd4c68b]
                : activePlanet.biome === 'radioactive'
                  ? [0xb4d878, 0x8dbb9c, 0xd5e9a1]
                  : activePlanet.biome === 'marsh'
                    ? [0x7fa883, 0xb5aa78, 0x85b8aa]
                    : activePlanet.biome === 'barren'
                      ? [0xa7a29a, 0x8e9ba8, 0xc3b7a3]
                      : activePlanet.biome === 'exotic'
                        ? [0xd38bd5, 0x91c3ef, 0xf2a4d5]
                        : [0x83a878, 0xd59a70, 0x91c3c0];
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: colors[kind],
    roughness: .62,
    clearcoat: .22,
    clearcoatRoughness: .4,
    sheen: .22,
    sheenColor: activePlanet.light
  });
  const accentMat = new THREE.MeshPhysicalMaterial({
    color: activePlanet.crystal,
    emissive: activePlanet.crystal,
    emissiveIntensity: .2,
    roughness: .42,
    clearcoat: .28
  });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x142127, roughness: .25 });
  const eyeGlow = new THREE.MeshBasicMaterial({ color: 0xc6ffeb });
  const creature = new THREE.Group();
  const body = new THREE.Mesh(shared.sphere, bodyMat);
  body.scale.set(kind === 2 ? .72 : .6, kind === 2 ? .3 : .43, .78);
  body.position.y = .77;
  creature.add(body);
  const undersideMat = new THREE.MeshStandardMaterial({
    color: new THREE.Color(colors[kind]).multiplyScalar(.62),
    roughness: .78
  });
  const underside = new THREE.Mesh(shared.sphere, undersideMat);
  underside.scale.set(kind === 2 ? .48 : .4, kind === 2 ? .105 : .18, .49);
  underside.position.set(0, kind === 2 ? .61 : .56, .06);
  creature.add(underside);
  const head = new THREE.Mesh(shared.sphere, bodyMat);
  head.scale.set(kind === 1 ? .35 : .32, .32, .31);
  head.position.set(.36, 1.03, -.34);
  creature.add(head);
  for (let i = 0; i < 4; i++) {
    const ridge = new THREE.Mesh(new THREE.ConeGeometry(.085 + (i % 2) * .025, .24 + seed * .08, 7), accentMat);
    ridge.position.set(0, 1.12, -.18 + i * .19);
    creature.add(ridge);
  }
  for (const side of [-1, 1]) {
    const eye = new THREE.Mesh(shared.smallSphere, eyeMat);
    eye.scale.set(.09, .12, .07);
    eye.position.set(.36 + side * .2, 1.09, -.61);
    creature.add(eye);
    const glint = new THREE.Mesh(shared.smallSphere, eyeGlow);
    glint.scale.setScalar(.035);
    glint.position.set(.37 + side * .2, 1.12, -.675);
    creature.add(glint);
    const antenna = new THREE.Mesh(new THREE.ConeGeometry(.055, kind === 1 ? .58 : .38, 5), accentMat);
    antenna.position.set(.3 + side * .22, 1.38, -.39);
    antenna.rotation.z = side * -.28;
    creature.add(antenna);
  }
  const limbs = [];
  if (kind === 2) {
    for (const side of [-1, 1]) {
      const wing = new THREE.Mesh(shared.sphere, bodyMat);
      wing.scale.set(.66, .08, .35);
      wing.position.set(side * .75, .83, .1);
      creature.add(wing);
      limbs.push({ mesh: wing, base: wing.rotation.z, wing: side });
    }
    const tail = new THREE.Mesh(shared.sphere, accentMat);
    tail.scale.set(.28, .08, .16);
    tail.position.set(0, .74, .82);
    creature.add(tail);
  } else {
    for (const side of [-1, 1]) {
      for (const front of [-1, 1]) {
        const leg = new THREE.Mesh(shared.capsule, bodyMat);
        leg.position.set(side * .36, .34, front * .4);
        leg.rotation.z = side * -.12;
        creature.add(leg);
        limbs.push({ mesh: leg, base: leg.rotation.x, side, front });
      }
    }
    const tail = new THREE.Mesh(shared.sphere, accentMat);
    tail.scale.set(.15, .16, .43);
    tail.position.set(-.47, .83, .47);
    creature.add(tail);
  }
  const groundY = terrainHeight(chunkX * CHUNK_SIZE + x, chunkZ * CHUNK_SIZE + z);
  creature.position.set(x, groundY + .05, z);
  creature.rotation.y = seed * Math.PI * 2;
  creature.userData = {
    species,
    scanId: `${activePlanet.id}:${chunkX}:${chunkZ}:${kind}`,
    chunkKey: `${chunkX},${chunkZ}`,
    kind,
    phase: seed * Math.PI * 2,
    speed: .35 + seed * .42,
    heading: seed * Math.PI * 2,
    turnTimer: 2 + seed * 5,
    homeX: x,
    homeZ: z,
    limbs,
    body,
    head
  };
  parent.add(creature);
  creatures.push(creature);
}

function disposeTree(root) {
  root.traverse((object) => {
    if (object.geometry && !Object.values(shared).includes(object.geometry)) object.geometry.dispose();
    if (object.material) {
      const materials = Array.isArray(object.material) ? object.material : [object.material];
      for (const material of materials) {
        if (material.userData.sharedTerrainMaterial) continue;
        material.map?.dispose();
        material.dispose();
      }
    }
  });
}

let loadedCenterX = null;
let loadedCenterZ = null;
function queueTerrainChunkBuild(cx, cz) {
  const key = `${cx},${cz}`;
  if (terrainChunks.has(key) || terrainChunkQueue.some(chunk => chunk.key === key)) return;
  terrainChunkQueue.push({ cx, cz, key, epoch: terrainBuildEpoch });
}

function scheduleTerrainChunkBuilds() {
  if (terrainChunkBuildScheduled || !terrainChunkQueue.length) return;
  terrainChunkBuildScheduled = true;
  requestAnimationFrame(processTerrainChunkQueue);
}

function processTerrainChunkQueue() {
  const task = terrainChunkQueue.shift();
  if (task && task.epoch === terrainBuildEpoch && !terrainChunks.has(task.key)
    && loadedCenterX !== null && Math.abs(task.cx - loadedCenterX) <= VIEW_RADIUS
    && Math.abs(task.cz - loadedCenterZ) <= VIEW_RADIUS) {
    buildVoxelChunk(task.cx, task.cz);
  }
  if (terrainChunkQueue.length) {
    requestAnimationFrame(processTerrainChunkQueue);
  } else {
    terrainChunkBuildScheduled = false;
  }
}

function updateTerrainChunks(force = false) {
  updateTerrainRegionReadout();
  const centerX = Math.floor(player.x / CHUNK_SIZE);
  const centerZ = Math.floor(player.z / CHUNK_SIZE);
  if (!force && centerX === loadedCenterX && centerZ === loadedCenterZ) return;
  loadedCenterX = centerX;
  loadedCenterZ = centerZ;
  for (const [key, chunk] of [...terrainChunks]) {
    const [cx, cz] = key.split(',').map(Number);
    if (Math.abs(cx - centerX) <= VIEW_RADIUS && Math.abs(cz - centerZ) <= VIEW_RADIUS) continue;
    world.remove(chunk);
    disposeTree(chunk);
    terrainChunks.delete(key);
    resources = resources.filter(resource => resource.userData.chunkKey !== key);
    for (let i = creatures.length - 1; i >= 0; i--) {
      if (creatures[i].userData.chunkKey === key) creatures.splice(i, 1);
    }
  }
  terrainChunkQueue.length = 0;
  for (let cx = centerX - VIEW_RADIUS; cx <= centerX + VIEW_RADIUS; cx++) {
    for (let cz = centerZ - VIEW_RADIUS; cz <= centerZ + VIEW_RADIUS; cz++) queueTerrainChunkBuild(cx, cz);
  }
  terrainChunkQueue.sort((a, b) => {
    const distanceA = (a.cx - centerX) ** 2 + (a.cz - centerZ) ** 2;
    const distanceB = (b.cx - centerX) ** 2 + (b.cz - centerZ) ** 2;
    return distanceA - distanceB;
  });
  scheduleTerrainChunkBuilds();
  const farBucketX = Math.floor(centerX / 6), farBucketZ = Math.floor(centerZ / 6);
  if (force || farBucketX !== lastFarBucketX || farBucketZ !== lastFarBucketZ) {
    lastFarBucketX = farBucketX;
    lastFarBucketZ = farBucketZ;
    updateFarTerrain(centerX * CHUNK_SIZE + CHUNK_SIZE / 2, centerZ * CHUNK_SIZE + CHUNK_SIZE / 2);
  }
}

function updateFarTerrain(centerX, centerZ) {
  const epoch = ++farTerrainBuildEpoch;
  const detailHole = VIEW_RADIUS * CHUNK_SIZE + CHUNK_SIZE / 2;
  const buildLevel = (segments, step, hole, targetName, complete) => {
    const extent = segments * step / 2;
    const side = segments + 1;
    const positions = new Float32Array(side * side * 3);
    const colors = new Float32Array(side * side * 3);
    const uvs = new Float32Array(side * side * 2);
    let row = 0;
    const buildRows = () => {
      if (epoch !== farTerrainBuildEpoch) return;
      const endRow = Math.min(segments + 1, row + 1);
      for (; row < endRow; row++) {
        for (let z = 0; z <= segments; z++) {
          const localX = -extent + row * step;
          const localZ = -extent + z * step;
          const worldX = centerX + localX, worldZ = centerZ + localZ;
          const height = terrainHeight(worldX, worldZ);
          const color = surfaceColor(height, worldX, worldZ);
          const vertex = (row * side + z) * 3;
          positions[vertex] = localX;
          positions[vertex + 1] = height;
          positions[vertex + 2] = localZ;
          colors[vertex] = color.r;
          colors[vertex + 1] = color.g;
          colors[vertex + 2] = color.b;
          const uv = (row * side + z) * 2;
          uvs[uv] = worldX / 24;
          uvs[uv + 1] = worldZ / 24;
        }
      }
      if (row <= segments) {
        requestAnimationFrame(buildRows);
        return;
      }
      const indices = [];
      for (let x = 0; x < segments; x++) {
        for (let z = 0; z < segments; z++) {
          const localX = -extent + (x + .5) * step;
          const localZ = -extent + (z + .5) * step;
          if (Math.abs(localX) < hole && Math.abs(localZ) < hole) continue;
          const a = x * side + z;
          const b = (x + 1) * side + z;
          const c = b + 1;
          const d = a + 1;
          indices.push(a, d, b, b, d, c);
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
      geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
      geometry.setIndex(indices);
      geometry.computeVertexNormals();
      const mesh = new THREE.Mesh(geometry, getTerrainMaterials()[0]);
      mesh.name = targetName;
      mesh.receiveShadow = true;
      mesh.position.set(centerX, 0, centerZ);
      const previous = targetName === 'mid-terrain' ? farTerrain : horizonTerrain;
      if (previous) {
        world.remove(previous);
        previous.geometry.dispose();
      }
      if (targetName === 'mid-terrain') farTerrain = mesh;
      else horizonTerrain = mesh;
      world.add(mesh);
      complete?.();
    };
    requestAnimationFrame(buildRows);
  };
  buildLevel(
    MID_TERRAIN_SEGMENTS,
    MID_TERRAIN_STEP,
    detailHole,
    'mid-terrain',
    () => {
      if (epoch === farTerrainBuildEpoch) {
        buildLevel(HORIZON_TERRAIN_SEGMENTS, HORIZON_TERRAIN_STEP, MID_TERRAIN_SEGMENTS * MID_TERRAIN_STEP / 2, 'horizon-terrain');
      }
    }
  );
}

function refreshTerrainArea(x, z, radius) {
  const minChunkX = Math.floor((x - radius) / CHUNK_SIZE);
  const maxChunkX = Math.floor((x + radius) / CHUNK_SIZE);
  const minChunkZ = Math.floor((z - radius) / CHUNK_SIZE);
  const maxChunkZ = Math.floor((z + radius) / CHUNK_SIZE);
  const affected = new Set();
  for (let cx = minChunkX; cx <= maxChunkX; cx++) {
    for (let cz = minChunkZ; cz <= maxChunkZ; cz++) affected.add(`${cx},${cz}`);
  }
  for (const key of affected) {
    const chunk = terrainChunks.get(key);
    if (!chunk) continue;
    world.remove(chunk);
    disposeTree(chunk);
    terrainChunks.delete(key);
  }
  resources = resources.filter(resource => !affected.has(resource.userData.chunkKey));
  for (let i = creatures.length - 1; i >= 0; i--) {
    if (affected.has(creatures[i].userData.chunkKey)) creatures.splice(i, 1);
  }
  for (const key of affected) {
    const [cx, cz] = key.split(',').map(Number);
    const centerX = Math.floor(player.x / CHUNK_SIZE);
    const centerZ = Math.floor(player.z / CHUNK_SIZE);
    if (Math.abs(cx - centerX) <= VIEW_RADIUS && Math.abs(cz - centerZ) <= VIEW_RADIUS) queueTerrainChunkBuild(cx, cz);
  }
  scheduleTerrainChunkBuilds();
}

function cycleTerrainTool() {
  const tools = ['MINE', 'CREATE', 'FLATTEN', 'RESTORE'];
  terrainTool = tools[(tools.indexOf(terrainTool) + 1) % tools.length];
  showToast(`TERRAIN TOOL · ${terrainTool} · G TO APPLY`);
}

function resizeTerrainTool(amount) {
  terrainRadius = THREE.MathUtils.clamp(terrainRadius + amount, 2, 10);
  showToast(`SCULPT RADIUS · ${terrainRadius.toFixed(1)} M`);
}

function applyTerrainTool() {
  if (player.ship || spaceFlight) {
    showToast('LAND ON A PLANET TO USE THE TERRAIN TOOL');
    return;
  }
  const distance = 4.8;
  const x = player.x - Math.sin(player.yaw) * distance;
  const z = player.z - Math.cos(player.yaw) * distance;
  const radius = terrainRadius * (terrainTool === 'FLATTEN' || terrainTool === 'RESTORE' ? 1.3 : 1);
  let edits = terrainEdits.get(activePlanet.id);
  if (!edits) {
    edits = [];
    terrainEdits.set(activePlanet.id, edits);
  }
  if (terrainTool === 'RESTORE') {
    const countBefore = edits.length;
    for (let i = edits.length - 1; i >= 0; i--) {
      if (Math.hypot(edits[i].x - x, edits[i].z - z) < radius + edits[i].radius * .55) edits.splice(i, 1);
    }
    if (edits.length === countBefore) {
      showToast('NO SCULPTED TERRAIN NEARBY TO RESTORE');
      return;
    }
    refreshTerrainArea(x, z, radius + 8);
    showToast('NATURAL TERRAIN RESTORED');
    return;
  }
  const level = terrainTool === 'FLATTEN' ? terrainHeight(x, z) : 0;
  edits.push({ mode: terrainTool, x, z, radius, strength: terrainTool === 'CREATE' ? 5 : 7, level });
  if (edits.length > 40) edits.shift();
  refreshTerrainArea(x, z, radius + 2);
  if (terrainTool === 'MINE') {
    const depositKey = `${activePlanet.id}:${Math.floor(x / 8)}:${Math.floor(z / 8)}`;
    if (!minedDeposits.has(depositKey) && hash2(Math.floor(x), Math.floor(z), activePlanet.seed + 743) > .58) {
      const backpackCount = Object.values(inventory).reduce((sum, value) => sum + value, 0) + supplies.oxygenCells;
      if (backpackCount < 24) {
        minedDeposits.add(depositKey);
        inventory[activePlanet.resource]++;
        updateInventory();
        showToast(`DEPOSIT EXPOSED · +1 ${activePlanet.crystalName.toUpperCase()}`);
        return;
      }
    }
  }
  showToast(`${terrainTool} · TERRAIN SCULPTED`);
}

function makeShip() {
  const built = createShip(THREE, shared, paintJobs[activePaint]);
  ship = built.ship;
  shipLight = built.shipLight;
  ship.position.set(0, terrainHeight(0, -8) + 4.05, -8);
  ship.rotation.set(0, 0, 0);
  world.add(ship);
  const padY = terrainHeight(0, -8);
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(13, 13, .22, 48), new THREE.MeshStandardMaterial({ color: 0x343a3b, roughness: .82, metalness: .18 }));
  pad.position.set(0, padY + .11, -8);
  pad.receiveShadow = true;
  world.add(pad);
  const padRing = new THREE.Mesh(new THREE.TorusGeometry(11.9, .06, 6, 64), new THREE.MeshBasicMaterial({ color: 0x9cf2df }));
  padRing.rotation.x = Math.PI / 2;
  padRing.position.set(0, padY + .24, -8);
  world.add(padRing);
  for (let i = 0; i < 8; i++) {
    const lamp = new THREE.Mesh(shared.sphere, new THREE.MeshBasicMaterial({ color: 0xffd18c }));
    lamp.scale.setScalar(.16);
    lamp.position.set(Math.cos(i * Math.PI / 4) * 10.4, padY + .29, -8 + Math.sin(i * Math.PI / 4) * 10.4);
    world.add(lamp);
  }
}
function makeOutpost() {
  const baseX = -23, baseZ = -20;
  const baseY = terrainHeight(baseX, baseZ);
  const base = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.6, 2.3, 12), new THREE.MeshStandardMaterial({ color: 0x697478, metalness: .35, roughness: .65 }));
  base.position.set(baseX, baseY + 1.65, baseZ);
  base.castShadow = true;
  base.receiveShadow = true;
  world.add(base);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(1.24, 14, 9, 0, Math.PI * 2, 0, Math.PI * .52), new THREE.MeshStandardMaterial({ color: 0x91d5cb, emissive: 0x39796d, emissiveIntensity: .34, roughness: .18, metalness: .2, transparent: true, opacity: .85 }));
  dome.position.set(baseX, baseY + 2.78, baseZ);
  world.add(dome);
  for (let i = 0; i < 3; i++) {
    const panelX = baseX + 4 + i * 1.4;
    const panelZ = baseZ - 3;
    const panel = new THREE.Mesh(shared.box, new THREE.MeshStandardMaterial({ color: 0x485963, metalness: .4, roughness: .55 }));
    panel.position.set(panelX, terrainHeight(panelX, panelZ) + 1.25, panelZ);
    panel.scale.set(1.05, .12, 1.8);
    panel.rotation.y = -.28;
    world.add(panel);
    const leg = new THREE.Mesh(shared.box, new THREE.MeshStandardMaterial({ color: 0x7b8583 }));
    leg.position.set(panel.position.x, panel.position.y - .38, panelZ);
    leg.scale.set(.13, .72, .13);
    world.add(leg);
  }
}

function makeStars() {
  const points = [];
  let state = 42317;
  const random = () => { state = (state * 16807) % 2147483647; return (state - 1) / 2147483646; };
  for (let i = 0; i < 900; i++) {
    const x = (random() - .5) * 720;
    const y = 24 + random() * 260;
    const z = (random() - .5) * 720;
    points.push(x, y, z);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
  const stars = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xfff1d8, size: .75, sizeAttenuation: true, transparent: true, opacity: .2, fog: false }));
  stars.name = 'stars';
  scene.add(stars);
}

function createPlanetEnvironment() {
  planetaryEnvironment?.dispose();
  scene.environment = null;
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) return;
  const colorHex = (value) => `#${value.toString(16).padStart(6, '0')}`;
  const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, colorHex(activePlanet.skyUpper));
  gradient.addColorStop(.42, colorHex(activePlanet.sky));
  gradient.addColorStop(.56, colorHex(activePlanet.fog));
  gradient.addColorStop(1, colorHex(activePlanet.dark));
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const random = seededRandom(Math.floor(activePlanet.seed * 1000) + 8183);
  for (let i = 0; i < 44; i++) {
    const x = random() * canvas.width;
    const y = 55 + random() * 86;
    const width = 12 + random() * 68;
    const height = 2 + random() * 9;
    context.fillStyle = `rgba(255,244,225,${.015 + random() * .035})`;
    context.beginPath();
    context.ellipse(x, y, width, height, (random() - .5) * .1, 0, Math.PI * 2);
    context.fill();
  }
  const sunGlow = context.createRadialGradient(112, 94, 2, 112, 94, 78);
  sunGlow.addColorStop(0, 'rgba(255,245,219,.82)');
  sunGlow.addColorStop(.12, 'rgba(255,220,165,.36)');
  sunGlow.addColorStop(1, 'rgba(255,195,132,0)');
  context.fillStyle = sunGlow;
  context.fillRect(24, 6, 176, 176);
  planetaryEnvironment = new THREE.CanvasTexture(canvas);
  planetaryEnvironment.mapping = THREE.EquirectangularReflectionMapping;
  planetaryEnvironment.colorSpace = THREE.SRGBColorSpace;
  scene.environment = planetaryEnvironment;
  scene.environmentIntensity = .48;
}

function createDeepSpaceBackground() {
  if (deepSpaceBackground) return deepSpaceBackground;
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  if (!context) return new THREE.Color(0x050a16);
  const base = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  base.addColorStop(0, '#050914');
  base.addColorStop(.48, '#101327');
  base.addColorStop(1, '#070b18');
  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const random = seededRandom(481027);
  const nebulaColors = ['111,130,194', '130,82,156', '45,138,158', '196,112,107'];
  for (let i = 0; i < 36; i++) {
    const x = random() * canvas.width;
    const y = 110 + random() * 280;
    const radius = 30 + random() * 150;
    const [red, green, blue] = nebulaColors[Math.floor(random() * nebulaColors.length)].split(',');
    const haze = context.createRadialGradient(x, y, radius * .06, x, y, radius);
    haze.addColorStop(0, `rgba(${red},${green},${blue},${.035 + random() * .035})`);
    haze.addColorStop(.55, `rgba(${red},${green},${blue},${.018 + random() * .02})`);
    haze.addColorStop(1, `rgba(${red},${green},${blue},0)`);
    context.fillStyle = haze;
    context.beginPath();
    context.ellipse(x, y, radius * (1.3 + random()), radius * (.26 + random() * .28), -.28, 0, Math.PI * 2);
    context.fill();
  }
  for (let i = 0; i < 1500; i++) {
    const x = random() * canvas.width;
    const y = random() * canvas.height;
    const size = random() < .035 ? .9 + random() * 1.4 : .25 + random() * .45;
    const alpha = .18 + random() * .64;
    context.fillStyle = `rgba(218,231,255,${alpha})`;
    context.fillRect(x, y, size, size);
  }
  deepSpaceBackground = new THREE.CanvasTexture(canvas);
  deepSpaceBackground.mapping = THREE.EquirectangularReflectionMapping;
  deepSpaceBackground.colorSpace = THREE.SRGBColorSpace;
  return deepSpaceBackground;
}

function makeMoonTexture(seed, baseColor) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const base = [
    (baseColor >> 16) & 255,
    (baseColor >> 8) & 255,
    baseColor & 255
  ];
  const image = context.createImageData(canvas.width, canvas.height);
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      const broad = valueNoise(x / 40, y / 28, seed + 17);
      const fine = valueNoise(x / 9, y / 8, seed + 53);
      const variation = 1 + broad * .13 + fine * .035;
      const index = (y * canvas.width + x) * 4;
      image.data[index] = Math.min(255, base[0] * variation);
      image.data[index + 1] = Math.min(255, base[1] * variation);
      image.data[index + 2] = Math.min(255, base[2] * variation);
      image.data[index + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  const random = seededRandom(seed + 787);
  for (let i = 0; i < 120; i++) {
    const x = random() * canvas.width;
    const y = random() * canvas.height;
    const radius = 2 + random() * (i < 16 ? 12 : 5);
    const crater = context.createRadialGradient(x - radius * .18, y - radius * .2, radius * .12, x, y, radius);
    crater.addColorStop(0, 'rgba(22,28,34,.02)');
    crater.addColorStop(.65, 'rgba(22,28,34,.12)');
    crater.addColorStop(.88, 'rgba(15,21,28,.32)');
    crater.addColorStop(1, 'rgba(235,240,235,.16)');
    context.fillStyle = crater;
    context.beginPath();
    context.ellipse(x, y, radius * (1.1 + random() * .28), radius, 0, 0, Math.PI * 2);
    context.fill();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return texture;
}

function updateSky() {
  if (!skyDome) return;
  const colors = [];
  const positions = skyDome.geometry.attributes.position;
  const horizon = new THREE.Color(activePlanet.sky);
  const upper = new THREE.Color(activePlanet.skyUpper);
  const scattering = new THREE.Color(0xffc991);
  const sunDirection = new THREE.Vector3(-58, 61, -156).normalize();
  for (let i = 0; i < positions.count; i++) {
    const height = positions.getY(i) / 500;
    const mix = THREE.MathUtils.smoothstep(height, -.04, .72);
    const color = horizon.clone().lerp(upper, mix);
    const sunDot = Math.max(0, (
      positions.getX(i) * sunDirection.x
      + positions.getY(i) * sunDirection.y
      + positions.getZ(i) * sunDirection.z
    ) / 500);
    color.lerp(scattering, Math.pow(sunDot, 7) * .2 + Math.pow(sunDot, 52) * .68);
    colors.push(color.r, color.g, color.b);
  }
  skyDome.geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  if (cloudMaterial) {
    cloudMaterial.color.setHex(activePlanet.cloudColor);
    cloudMaterial.opacity = activePlanet.cloudOpacity;
  }
}

function createSky() {
  const geometry = new THREE.SphereGeometry(500, 48, 24);
  skyDome = new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, depthWrite: false, fog: false }));
  skyDome.frustumCulled = false;
  skyDome.renderOrder = -10;
  scene.add(skyDome);
  updateSky();
}

function createClouds() {
  if (cloudSystem) scene.remove(cloudSystem);
  if (cloudMaterial) {
    cloudMaterial.map?.dispose();
    cloudMaterial.dispose();
  }
  cloudSystem = new THREE.Group();
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  const texture = context ? (() => {
    const random = seededRandom(9167 + Math.floor(activePlanet.seed));
    for (let i = 0; i < 22; i++) {
      const x = 20 + random() * 216;
      const y = 28 + random() * 68;
      const radius = 9 + random() * 27;
      const shadow = context.createRadialGradient(x, y + radius * .28, 1, x, y + radius * .28, radius * 1.35);
      shadow.addColorStop(0, 'rgba(45,55,72,.19)');
      shadow.addColorStop(1, 'rgba(45,55,72,0)');
      context.fillStyle = shadow;
      context.beginPath();
      context.ellipse(x, y + radius * .28, radius * 1.5, radius * .78, 0, 0, Math.PI * 2);
      context.fill();
      const puff = context.createRadialGradient(x - radius * .2, y - radius * .28, radius * .06, x, y, radius);
      puff.addColorStop(0, `rgba(255,255,255,${.28 + random() * .22})`);
      puff.addColorStop(.52, 'rgba(255,255,255,.23)');
      puff.addColorStop(.82, 'rgba(255,255,255,.1)');
      puff.addColorStop(1, 'rgba(255,255,255,0)');
      context.fillStyle = puff;
      context.beginPath();
      context.ellipse(x, y, radius * 1.4, radius * .82, (random() - .5) * .22, 0, Math.PI * 2);
      context.fill();
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    return map;
  })() : null;
  cloudMaterial = new THREE.SpriteMaterial({ map: texture, color: activePlanet.cloudColor, transparent: true, opacity: .58, depthWrite: false, fog: false });
  const random = seededRandom(88731 + Math.floor(activePlanet.seed));
  const clusterCount = activePlanet.biome === 'gas' ? 24 : activePlanet.biome === 'desert' ? 14 : 19;
  for (let i = 0; i < clusterCount; i++) {
    const angle = random() * Math.PI * 2;
    const distance = i < 8 ? 8 + random() * 48 : 68 + random() * 190;
    const cluster = new THREE.Group();
    cluster.position.set(
      Math.cos(angle) * distance,
      activePlanet.cloudBase + random() * activePlanet.cloudThickness,
      Math.sin(angle) * distance
    );
    const puffs = 2 + Math.floor(random() * 3);
    for (let puff = 0; puff < puffs; puff++) {
      const cloud = new THREE.Sprite(cloudMaterial);
      cloud.position.set((random() - .5) * 12, (random() - .5) * 6, (random() - .5) * 8);
      const cloudScale = activePlanet.biome === 'gas' ? 1.15 : 1;
      cloud.scale.set((27 + random() * 34) * cloudScale, (13 + random() * 17) * cloudScale, 1);
      cloud.rotation.z = random() * Math.PI;
      cluster.add(cloud);
    }
    cloudSystem.add(cluster);
  }
  scene.add(cloudSystem);
  updateSky();
}

function createWeather() {
  const type = activePlanet.weatherType;
  if (!type || type === 'CLEAR') {
    terrainWeather = null;
    weatherParticles = null;
    return;
  }
  const kind = /SNOW|BLIZZARD/.test(type) ? 'snow'
    : /RAIN|SQUALL|FALLOUT|STORM/.test(type) ? 'rain'
      : /DUST|ASH|SPORE|WIND/.test(type) ? 'drift'
        : 'mist';
  const count = kind === 'rain' ? 420 : kind === 'snow' ? 330 : kind === 'drift' ? 230 : 140;
  const positions = new Float32Array(count * 3);
  const random = seededRandom(Math.floor(activePlanet.seed * 1000) + 811);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (random() - .5) * 110;
    positions[i * 3 + 1] = random() * 62 - 8;
    positions[i * 3 + 2] = (random() - .5) * 110;
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 32;
  const spriteContext = sprite.getContext('2d');
  let particleTexture = null;
  if (spriteContext) {
    const glow = spriteContext.createRadialGradient(16, 16, 1, 16, 16, 16);
    glow.addColorStop(0, 'rgba(255,255,255,.82)');
    glow.addColorStop(.4, 'rgba(255,255,255,.36)');
    glow.addColorStop(1, 'rgba(255,255,255,0)');
    spriteContext.fillStyle = glow;
    spriteContext.fillRect(0, 0, 32, 32);
    particleTexture = new THREE.CanvasTexture(sprite);
  }
  const color = kind === 'snow' ? 0xe7f7ff
    : /TOXIC|ACID|FALLOUT|ION/.test(type) ? activePlanet.crystal
      : kind === 'rain' ? 0xc4d8df : activePlanet.light;
  weatherParticles = new THREE.Points(geometry, new THREE.PointsMaterial({
    color,
    map: particleTexture,
    size: kind === 'snow' ? .38 : kind === 'rain' ? .22 : .62,
    transparent: true,
    opacity: kind === 'mist' ? .28 : .48,
    alphaTest: .015,
    depthWrite: false,
    sizeAttenuation: true
  }));
  terrainWeather = {
    kind,
    fall: kind === 'rain' ? 36 : kind === 'snow' ? 9 : 2,
    wind: kind === 'snow' ? 5 : kind === 'drift' ? 8 : 1.5,
    random
  };
  weatherParticles.frustumCulled = false;
  world.add(weatherParticles);
}

function clearWorld() {
  terrainBuildEpoch++;
  terrainChunkQueue.length = 0;
  farTerrainBuildEpoch++;
  if (ship?.parent === scene) {
    scene.remove(ship);
    disposeTree(ship);
  }
  for (const child of [...world.children]) {
    world.remove(child);
    disposeTree(child);
  }
  farTerrain = null;
  horizonTerrain = null;
  resources = [];
  creatures.length = 0;
  floatingIslands.length = 0;
  windPlants.length = 0;
  animatedWater.length = 0;
  terrainChunks.clear();
  surfaceRegionCache.clear();
  loadedCenterX = null;
  loadedCenterZ = null;
  lastFarBucketX = null;
  lastFarBucketZ = null;
  ship = null;
  shipLight = null;
  atmosphericVelocity.set(0, 0, 0);
  shipInteriorMode = false;
  terrainWeather = null;
  weatherParticles = null;
  waterSurfaceLevel = 0;
  underwater = false;
}

function buildWorld() {
  clearWorld();
  spaceFlight = false;
  dockedStation = false;
  shipInteriorMode = false;
  if (station) {
    station.userData.interior.visible = false;
    station.userData.exterior.visible = true;
  }
  world.visible = true;
  spaceSystem.visible = false;
  skyDome && (skyDome.visible = true);
  cloudSystem && (cloudSystem.visible = true);
  distantSystem.visible = true;
  scene.background = new THREE.Color(activePlanet.sky);
  const fogFar = activePlanet.biome === 'desert' ? 1180 : activePlanet.biome === 'jelly' ? 880 : 1040;
  const stormy = /STORM|BLIZZARD|FOG|SPORE|SQUALL|ASHFALL/.test(activePlanet.weatherType);
  const weatherVisibility = stormy ? .72 : 1;
  planetaryFog = { color: activePlanet.fog, near: fogFar * .3 * weatherVisibility, far: fogFar * weatherVisibility };
  scene.fog = new THREE.Fog(planetaryFog.color, planetaryFog.near, planetaryFog.far);
  skyLight.color.setHex(activePlanet.skyUpper);
  skyLight.groundColor.setHex(activePlanet.ground);
  skyLight.intensity = 1.05;
  sunlight.color.setHex(0xffe2bd);
  createPlanetEnvironment();
  updateSky();
  createClouds();
  createWeather();
  const stars = scene.getObjectByName('stars');
  if (stars) stars.material.opacity = .035;
  makeShip();
  makeOutpost();
  if (activePlanet.hasWater) {
    makeWater();
    makeRiver();
  }
  updateTerrainChunks(true);
  makeDistantPlanets();
  makeShootingStars();
}

function makePlanetTexture(planet) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const image = context.createImageData(canvas.width, canvas.height);
  const channels = (hex) => [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
  const base = channels(planet.color);
  const land = channels(planet.ground);
  const high = channels(planet.light);
  const dark = channels(planet.dark);
  const water = channels(planet.waterColor || planet.dark);
  const snow = channels(0xe9eee8);
  const cloud = channels(0xf4f5ef);
  const mix = (a, b, t) => [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t
  ];
  const smooth = (value, low, highValue) => {
    const t = THREE.MathUtils.clamp((value - low) / (highValue - low), 0, 1);
    return t * t * (3 - 2 * t);
  };
  for (let y = 0; y < canvas.height; y++) {
    const v = y / canvas.height;
    const latitude = Math.abs(v - .5) * 2;
    for (let x = 0; x < canvas.width; x++) {
      const u = x / canvas.width;
      const broad = valueNoise(u * 9, v * 5, planet.seed + 67);
      const detail = valueNoise(u * 25, v * 14, planet.seed + 129);
      const grain = valueNoise(u * 58, v * 32, planet.seed + 271);
      const band = Math.sin(v * 82 + broad * 4 + detail * 1.5);
      let color = base;
      if (planet.biome === 'earthlike' || planet.biome === 'marsh' || planet.biome === 'toxic') {
        const continent = smooth(broad + detail * .22, -.04, .2);
        color = mix(water, land, continent);
        color = mix(color, high, smooth(detail, .48, .82) * .28);
        if (planet.biome === 'earthlike') {
          color = mix(color, snow, smooth(latitude, .78, .96) * .84);
          color = mix(color, cloud, smooth(valueNoise(u * 34, v * 20, planet.seed + 391), .38, .68) * .15);
        }
      } else if (planet.biome === 'gas') {
        const stripe = .5 + .5 * Math.sin(v * 94 + broad * 8 + detail * 2);
        color = mix(dark, base, .38 + stripe * .42);
        color = mix(color, high, smooth(detail, .48, .83) * .32);
      } else if (planet.biome === 'volcanic') {
        const crust = mix(dark, land, smooth(broad + detail * .26, -.28, .36) * .75);
        const fissure = smooth(1 - Math.abs(detail - broad * .42), .93, .997);
        color = mix(crust, channels(0xff9a52), fissure * .62);
      } else if (planet.biome === 'glacier') {
        color = mix(dark, high, .36 + smooth(broad + detail * .28, -.2, .5) * .52);
        color = mix(color, channels(0xe5f2f0), smooth(latitude, .8, 1) * .48);
      } else if (planet.biome === 'desert' || planet.biome === 'barren') {
        const dune = .5 + .5 * Math.sin(v * (planet.biome === 'desert' ? 160 : 96) + broad * 7 + detail * 2);
        color = mix(land, high, .12 + dune * .28 + Math.max(0, broad) * .12);
      } else if (planet.biome === 'sponge') {
        const pore = smooth(Math.abs(detail + broad * .32), .5, .94);
        color = mix(dark, land, .35 + smooth(broad, -.25, .48) * .42);
        color = mix(color, dark, pore * .62);
      } else if (planet.biome === 'jelly' || planet.biome === 'exotic' || planet.biome === 'radioactive') {
        const glow = smooth(broad + detail * .3, -.05, .6);
        color = mix(dark, base, .35 + glow * .54);
        color = mix(color, high, smooth(grain, .24, .82) * .28);
      } else {
        color = mix(dark, land, .3 + smooth(broad + detail * .2, -.28, .54) * .5);
        color = mix(color, high, smooth(grain, .34, .82) * .2);
      }
      const texture = 1 + grain * .075;
      const index = (y * canvas.width + x) * 4;
      image.data[index] = THREE.MathUtils.clamp(color[0] * texture, 0, 255);
      image.data[index + 1] = THREE.MathUtils.clamp(color[1] * texture, 0, 255);
      image.data[index + 2] = THREE.MathUtils.clamp(color[2] * texture, 0, 255);
      image.data[index + 3] = 255;
    }
  }
  context.putImageData(image, 0, 0);
  if (planet.biome === 'gas') {
    const random = seededRandom(Math.floor(planet.seed * 10000));
    for (let i = 0; i < 9; i++) {
      const y = 18 + random() * (canvas.height - 36);
      const radius = 8 + random() * 21;
      const storm = context.createRadialGradient(256 + (random() - .5) * 160, y, 2, 256, y, radius * 2.4);
      storm.addColorStop(0, 'rgba(255,240,215,.3)');
      storm.addColorStop(1, 'rgba(255,240,215,0)');
      context.fillStyle = storm;
      context.fillRect(0, y - radius * 2.4, canvas.width, radius * 4.8);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  return texture;
}

function makeAsteroidField(parent, count, seed, radius, radialSpread, verticalSpread, surfaceField = false) {
  const geometry = new THREE.IcosahedronGeometry(1, 1);
  const vertices = geometry.attributes.position;
  for (let i = 0; i < vertices.count; i++) {
    const roughness = .82 + hash2(i, i * .73, seed) * .38;
    vertices.setXYZ(i, vertices.getX(i) * roughness, vertices.getY(i) * roughness, vertices.getZ(i) * roughness);
  }
  vertices.needsUpdate = true;
  geometry.computeVertexNormals();
  const material = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .88 });
  const field = new THREE.InstancedMesh(geometry, material, count);
  const random = seededRandom(seed);
  const matrix = new THREE.Matrix4();
  const position = new THREE.Vector3();
  const rotation = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const color = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const angle = random() * Math.PI * 2;
    const distance = radius + (random() - .5) * radialSpread;
    const altitude = surfaceField
      ? 125 + Math.sin(angle * 2.7 + seed) * 62 + (random() - .5) * verticalSpread
      : Math.sin(angle * 5 + seed) * 9 + (random() - .5) * verticalSpread;
    position.set(Math.cos(angle) * distance, altitude, Math.sin(angle) * distance);
    rotation.setFromEuler(new THREE.Euler(random() * Math.PI, random() * Math.PI, random() * Math.PI));
    const size = .55 + Math.pow(random(), 2) * (surfaceField ? 4.2 : 5.2);
    scale.set(size * (.72 + random() * .55), size * (.58 + random() * .56), size * (.72 + random() * .55));
    matrix.compose(position, rotation, scale);
    field.setMatrixAt(i, matrix);
    color.setHSL(.08 + random() * .08, .08 + random() * .14, .2 + random() * .23);
    field.setColorAt(i, color);
  }
  field.instanceMatrix.needsUpdate = true;
  if (field.instanceColor) field.instanceColor.needsUpdate = true;
  field.frustumCulled = false;
  parent.add(field);
  return field;
}

function makeShootingStars() {
  for (const star of shootingStars) {
    meteorSystem.remove(star.mesh);
    star.mesh.geometry.dispose();
    star.mesh.material.dispose();
  }
  shootingStars.length = 0;
  const random = seededRandom(Math.floor(activePlanet.seed * 1000) + 38191);
  for (let i = 0; i < 5; i++) {
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(new Float32Array(6), 3));
    const material = new THREE.LineBasicMaterial({
      color: i % 2 ? activePlanet.light : 0xffe6be,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      fog: false
    });
    const mesh = new THREE.Line(geometry, material);
    mesh.visible = false;
    mesh.frustumCulled = false;
    meteorSystem.add(mesh);
    shootingStars.push({
      mesh,
      random: seededRandom(Math.floor(random() * 2147483646) + i * 983),
      cooldown: random() * 8 + i * 1.4,
      life: 0,
      duration: 1.35 + random() * .9,
      start: new THREE.Vector3(),
      velocity: new THREE.Vector3()
    });
  }
  meteorSystem.visible = true;
}

function updateShootingStars(delta) {
  for (const star of shootingStars) {
    if (!star.mesh.visible) {
      star.cooldown -= delta;
      if (star.cooldown > 0) continue;
      const random = star.random;
      const direction = new THREE.Vector3((random() - .5) * 1.2, -.22 - random() * .4, (random() - .5) * 1.2).normalize();
      const tail = direction.clone().multiplyScalar(-24);
      const position = star.mesh.geometry.attributes.position;
      position.setXYZ(0, 0, 0, 0);
      position.setXYZ(1, tail.x, tail.y, tail.z);
      position.needsUpdate = true;
      star.mesh.geometry.computeBoundingSphere();
      star.start.set((random() - .5) * 760, 150 + random() * 360, (random() - .5) * 760);
      star.velocity.copy(direction).multiplyScalar(44 + random() * 34);
      star.life = 0;
      star.duration = 1.35 + random() * .9;
      star.mesh.visible = true;
    }
    star.life += delta;
    if (star.life >= star.duration) {
      star.mesh.visible = false;
      star.cooldown = 3 + star.random() * 9;
      continue;
    }
    star.mesh.position.copy(star.start).addScaledVector(star.velocity, star.life);
    star.mesh.material.opacity = Math.sin(Math.PI * star.life / star.duration) * .92;
  }
}

function makeAtmosphereShell(radius, color) {
  const shell = new THREE.Mesh(shared.sphere, new THREE.ShaderMaterial({
    uniforms: { glowColor: { value: new THREE.Color(color) } },
    vertexShader: `
      varying vec3 viewNormal;
      varying vec3 viewDirection;
      void main() {
        vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
        viewNormal = normalize(normalMatrix * normal);
        viewDirection = normalize(-viewPosition.xyz);
        gl_Position = projectionMatrix * viewPosition;
      }
    `,
    fragmentShader: `
      uniform vec3 glowColor;
      varying vec3 viewNormal;
      varying vec3 viewDirection;
      void main() {
        float fresnel = pow(1.0 - abs(dot(normalize(viewNormal), normalize(viewDirection))), 2.4);
        float glow = smoothstep(0.0, 0.9, fresnel) * 0.54;
        gl_FragColor = vec4(glowColor, glow);
      }
    `,
    transparent: true,
    side: THREE.BackSide,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  }));
  shell.scale.setScalar(radius * 1.055);
  return shell;
}

function makeStation() {
  const built = createStation(THREE, shared);
  station = built.station;
  stationPosition = built.position;
  return station;
}

function createSpaceSystem() {
  for (const child of [...spaceSystem.children]) {
    spaceSystem.remove(child);
    disposeTree(child);
  }
  for (const planet of planets) {
    const radius = planet.id === activePlanet.id ? 78 : planet.biome === 'gas' ? 86 : 62;
    const texture = makePlanetTexture(planet);
    const globe = new THREE.Mesh(shared.sphere, new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: texture,
      roughness: .94,
      emissive: planet.dark,
      emissiveIntensity: .16
    }));
    globe.scale.setScalar(radius);
    globe.position.copy(spacePlanetPositions[planet.id]);
    spaceSystem.add(globe);
    const atmosphere = makeAtmosphereShell(radius, planet.light);
    atmosphere.position.copy(globe.position);
    spaceSystem.add(atmosphere);
    const planetSeed = coordinateSeed(planet.grid.x, planet.grid.y, planet.grid.z);
    if (planet.biome === 'gas' || planetSeed % 4 === 0) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(radius * 1.24, radius * .012, 8, 96),
        new THREE.MeshBasicMaterial({ color: planet.light, transparent: true, opacity: .46, side: THREE.DoubleSide })
      );
      ring.position.copy(globe.position);
      ring.rotation.set(.7, .15, .12);
      spaceSystem.add(ring);
    }
  }
  makeAsteroidField(spaceSystem, 280, Math.floor(activePlanet.seed * 1000) + 52711, 196, 74, 54);
  spaceSystem.add(makeStation());
  spaceSystem.visible = true;
}

function makeSkyMoon(radius, orbitRadius, phase, speed, color, seed) {
  const group = new THREE.Group();
  const texture = makeMoonTexture(seed, color);
  const surface = new THREE.Mesh(shared.sphere, new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: texture,
    bumpMap: texture,
    bumpScale: .16,
    roughness: .96
  }));
  surface.scale.setScalar(radius);
  group.add(surface);
  const haze = makeAtmosphereShell(radius, activePlanet.light);
  haze.scale.multiplyScalar(1.025);
  group.add(haze);
  group.userData.orbitRadius = orbitRadius;
  group.userData.orbitPhase = phase;
  group.userData.orbitSpeed = speed;
  group.userData.orbitHeight = 142 + radius * 2;
  group.userData.rotationSpeed = speed * .42;
  distantSystem.add(group);
  skyMoons.push(group);
}

function makeDistantPlanets() {
  for (const child of [...distantSystem.children]) {
    distantSystem.remove(child);
    disposeTree(child);
  }
  skyMoons.length = 0;
  const sunMaterial = new THREE.MeshBasicMaterial({ color: 0xffc981 });
  const sun = new THREE.Mesh(shared.sphere, sunMaterial);
  sun.position.set(-58, 61, -156);
  sun.scale.setScalar(14);
  distantSystem.add(sun);
  const sunTextureCanvas = document.createElement('canvas');
  sunTextureCanvas.width = sunTextureCanvas.height = 128;
  const context = sunTextureCanvas.getContext('2d');
  if (context) {
    const glow = context.createRadialGradient(64, 64, 3, 64, 64, 64);
    glow.addColorStop(0, 'rgba(255,244,211,0.9)');
    glow.addColorStop(.15, 'rgba(255,208,135,0.45)');
    glow.addColorStop(1, 'rgba(255,184,106,0)');
    context.fillStyle = glow;
    context.fillRect(0, 0, 128, 128);
    const texture = new THREE.CanvasTexture(sunTextureCanvas);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, color: 0xffd59a, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.position.copy(sun.position);
    halo.scale.set(74, 74, 1);
    distantSystem.add(halo);
  }
  makeSkyMoon(11.5, 226, .82, .0011, 0x9ca9aa, Math.floor(activePlanet.seed * 1000) + 71);
  makeSkyMoon(5.8, 312, 2.42, -.00072, 0xc3b9a2, Math.floor(activePlanet.seed * 1000) + 113);
  const destinations = planets.filter(planet => planet.id !== activePlanet.id);
  destinations.forEach((planet) => {
    const texture = makePlanetTexture(planet);
    const orb = new THREE.Mesh(shared.sphere, new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: texture,
      roughness: .92,
      emissive: planet.dark,
      emissiveIntensity: .12
    }));
    const direction = spacePlanetPositions[planet.id].clone().normalize();
    const seed = coordinateSeed(planet.grid.x, planet.grid.y, planet.grid.z);
    orb.scale.setScalar(planet.biome === 'gas' ? 22 : 14 + seed % 10);
    orb.position.copy(direction.multiplyScalar(240));
    distantSystem.add(orb);
    const atmosphere = makeAtmosphereShell(planet.biome === 'gas' ? 22 : 14 + seed % 10, planet.light);
    atmosphere.position.copy(orb.position);
    distantSystem.add(atmosphere);
    if (planet.biome === 'gas' || seed % 4 === 0) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(planet.biome === 'gas' ? 30 : 19, .16, 8, 96), new THREE.MeshBasicMaterial({ color: planet.light, transparent: true, opacity: .5, side: THREE.DoubleSide }));
      ring.position.copy(orb.position);
      ring.rotation.x = .55;
      distantSystem.add(ring);
    }
  });
  makeAsteroidField(distantSystem, 190, Math.floor(activePlanet.seed * 1000) + 9923, 470, 240, 110, true);
}

function updateDestinationButtons() {
  const canSetCourse = player.ship || dockedStation;
  ui.destinationList.innerHTML = '';
  ui.chartDestinationList.innerHTML = '';
  planets.forEach((planet, index) => {
    const makeButton = (isModal) => {
      const button = document.createElement('button');
      button.className = `destination-button${planet.id === activePlanet.id ? ' current' : ''}${isModal ? ' chart-destination' : ''}`;
      button.disabled = planet.id === activePlanet.id || (!canSetCourse && !isModal);
      button.innerHTML = `<span class="destination-orb" style="--orb-light:#${planet.light.toString(16).padStart(6, '0')};--orb-main:#${planet.color.toString(16).padStart(6, '0')};--orb-dark:#${planet.dark.toString(16).padStart(6, '0')};--orb-glow:#${planet.light.toString(16).padStart(6, '0')}"></span><span class="destination-copy"><strong>${planet.name}</strong><small>${planet.sub}</small></span><small>${planet.id === activePlanet.id ? 'HERE' : isModal ? 'SET COURSE ↗' : 'LAND'}</small>`;
      if (isModal) {
        button.disabled = planet.id === activePlanet.id || !canSetCourse;
        if (planet.id !== activePlanet.id) button.addEventListener('click', () => {
          travelTo(planet);
          closeChart();
        });
      } else if (planet.id !== activePlanet.id) button.addEventListener('click', () => travelTo(planet));
      return button;
    };
    if (index < 4) ui.destinationList.appendChild(makeButton(false));
    ui.chartDestinationList.appendChild(makeButton(true));
  });
  ui.chartFootnote.textContent = canSetCourse ? 'Choose a destination to set down' : 'Board your ship to travel between worlds';
}

function updatePlanetCard() {
  const { x, y, z } = activePlanet.grid;
  ui.sector.textContent = `SECTOR ${x} · ${y} · ${z}`;
  ui.planetName.textContent = activePlanet.name;
  displayedTerrainZone = '';
  updateTerrainRegionReadout();
  const weatherName = weatherLabels[activePlanet.weatherType] || activePlanet.weatherType.split(' ')[0];
  ui.planetWeather.textContent = `${activePlanet.weather} · ${weatherName}`;
  ui.planetWeather.title = `${activePlanet.weatherType} · ${activePlanet.weather}`;
  ui.planetVisual.style.setProperty('--planet-light', `#${activePlanet.light.toString(16).padStart(6, '0')}`);
  ui.planetVisual.style.setProperty('--planet-main', `#${activePlanet.color.toString(16).padStart(6, '0')}`);
  ui.planetVisual.style.setProperty('--planet-dark', `#${activePlanet.dark.toString(16).padStart(6, '0')}`);
  ui.planetVisual.style.setProperty('--planet-glow', `#${activePlanet.color.toString(16).padStart(6, '0')}`);
}

function updateTerrainRegionReadout() {
  if (!ui.planetDescription) return;
  const region = getTerrainRegionAt(player.x, player.z);
  if (region.type === displayedTerrainZone) return;
  displayedTerrainZone = region.type;
  const planetTheme = activePlanet.sub.split(' · ')[0];
  ui.planetDescription.textContent = `${planetTheme} · ${terrainZoneLabels[region.type] || 'FRONTIER'}`;
}

function toggleCinematicMode() {
  const enabled = document.body.classList.toggle('cinematic');
  const button = $('#hud-button');
  button.setAttribute('aria-pressed', String(enabled));
  button.title = enabled ? 'Show interface (H)' : 'Hide interface (H)';
}

function updateInventory() {
  for (const type of Object.keys(inventory)) ui.counts[type].textContent = inventory[type];
  const total = Object.values(inventory).reduce((sum, value) => sum + value, 0);
  ui.total.textContent = total;
  const samples = Math.min(3, total);
  ui.missionCount.textContent = `${samples} / 3`;
  ui.missionFill.style.width = `${samples / 3 * 100}%`;
  const costMet = inventory.crystal >= 3 && inventory.alloy >= 2;
  const canUpgrade = engineLevel < 3 && costMet;
  $('#upgrade-button').disabled = !canUpgrade || player.ship;
  $('#upgrade-cost').textContent = engineLevel >= 3 ? 'MAX ENGINE LEVEL' : player.ship ? 'LAND TO UPGRADE' : canUpgrade ? 'READY TO TUNE' : `${Math.max(0, 3 - inventory.crystal)} ◆ · ${Math.max(0, 2 - inventory.alloy)} ⬡ TO GO`;
  if (!missionComplete && total >= 3) {
    missionComplete = true;
    ui.missionHint.textContent = 'Three samples collected — lovely work!';
    showToast('FIELD STUDY COMPLETE · NICE WORK');
  } else if (missionComplete) ui.missionHint.textContent = 'Your ship is ready for another world';
  else ui.missionHint.textContent = 'Find a glowing resource nearby';
  renderInventory();
  updateVitals();
}

const inventoryItems = [
  { type: 'crystal', name: 'Sun crystal', icon: '◆', tint: '#ffd18c' },
  { type: 'alloy', name: 'Star alloy', icon: '⬡', tint: '#a9d8f6' },
  { type: 'ice', name: 'Frost glass', icon: '✳', tint: '#9cf2df' }
];

function renderInventory() {
  const total = Object.values(inventory).reduce((sum, value) => sum + value, 0) + supplies.oxygenCells;
  ui.backpackTotal.textContent = `${total} / 24`;
  ui.inventorySlots.innerHTML = '';
  for (const item of inventoryItems) {
    const slot = document.createElement('div');
    slot.className = 'inventory-slot';
    slot.innerHTML = `<span class="slot-glyph" style="color:${item.tint}">${item.icon}</span><span class="slot-copy"><strong>${item.name}</strong><small>RAW MATERIAL</small></span><span class="slot-count">×${inventory[item.type]}</span><button class="drop-item" aria-label="Discard one ${item.name}" title="Discard one">−</button>`;
    const drop = slot.querySelector('.drop-item');
    drop.disabled = inventory[item.type] < 1;
    drop.addEventListener('click', () => {
      if (inventory[item.type] < 1) return;
      inventory[item.type]--;
      updateInventory();
      showToast(`DISCARDED 1 ${item.name.toUpperCase()}`);
    });
    ui.inventorySlots.appendChild(slot);
  }
  const cellSlot = document.createElement('div');
  cellSlot.className = 'inventory-slot';
  cellSlot.innerHTML = `<span class="slot-glyph" style="color:#a7f2df">◉</span><span class="slot-copy"><strong>Oxygen canister</strong><small>LIFE SUPPORT</small></span><span class="slot-count">×${supplies.oxygenCells}</span><button class="drop-item" aria-label="Discard one oxygen canister" title="Discard one">−</button>`;
  const dropCell = cellSlot.querySelector('.drop-item');
  dropCell.disabled = supplies.oxygenCells < 1;
  dropCell.addEventListener('click', () => {
    if (supplies.oxygenCells < 1) return;
    supplies.oxygenCells--;
    updateInventory();
    showToast('OXYGEN CANISTER DISCARDED');
  });
  ui.inventorySlots.appendChild(cellSlot);
  ui.oxygenCells.textContent = `×${supplies.oxygenCells}`;
  $('#craft-oxygen').disabled = inventory.crystal < 1 || inventory.alloy < 1 || total >= 24;
  $('#use-oxygen').disabled = supplies.oxygenCells < 1 || player.oxygen >= 99;
  ui.discoveryCount.textContent = discoveries.size;
  ui.guideStatus.textContent = discoveries.size ? 'FIELD ACTIVE' : 'UNSTARTED';
  ui.engineLevel.textContent = `ENGINE · MK ${['I', 'II', 'III'][engineLevel - 1]}`;
  const canUpgrade = engineLevel < 3 && inventory.crystal >= 3 && inventory.alloy >= 2 && !player.ship;
  ui.workshopUpgrade.disabled = !canUpgrade;
  ui.workshopUpgrade.innerHTML = engineLevel >= 3 ? 'ENGINE FULLY TUNED <small>MAX MK III</small>' : `TUNE ENGINE <small>${player.ship ? 'LAND TO SERVICE' : '3 ◆ · 2 ⬡'}</small>`;
  if (!ui.paintOptions.children.length) {
    paintJobs.forEach((paint, index) => {
      const swatch = document.createElement('button');
      swatch.className = 'paint-swatch';
      swatch.title = paint.name;
      swatch.setAttribute('aria-label', `Paint ship ${paint.name.toLowerCase()}`);
      swatch.style.setProperty('--swatch', `#${paint.color.toString(16).padStart(6, '0')}`);
      swatch.innerHTML = '<i></i>';
      swatch.addEventListener('click', () => {
        activePaint = index;
        applyShipPaint();
        renderInventory();
        showToast(`HULL REPAINTED · ${paint.name}`);
      });
      ui.paintOptions.appendChild(swatch);
    });
  }
  [...ui.paintOptions.children].forEach((swatch, index) => swatch.classList.toggle('selected', index === activePaint));
  ui.paintDescription.textContent = `${paintJobs[activePaint].name} · ${paintJobs[activePaint].description}`;
}

function updateVitals() {
  const values = [
    { value: player.health, label: ui.healthValue, fill: ui.healthFill },
    { value: player.shield, label: ui.shieldValue, fill: ui.shieldFill },
    { value: player.oxygen, label: ui.oxygenValue, fill: ui.oxygenFill }
  ];
  for (const item of values) {
    const value = Math.round(THREE.MathUtils.clamp(item.value, 0, 100));
    item.label.textContent = `${value}%`;
    item.fill.style.width = `${value}%`;
    item.fill.classList.toggle('critical', value < 25);
  }
}

function applyShipPaint() {
  if (!ship) return;
  const finish = paintJobs[activePaint];
  ship.userData.bodyMat.color.setHex(finish.color);
  ship.userData.accentMat.color.setHex(finish.accent);
  ship.userData.accentMat.emissive.setHex(finish.accent);
}

function craftOxygen() {
  if (inventory.crystal < 1 || inventory.alloy < 1) {
    showToast('NEED 1 SUN CRYSTAL AND 1 STAR ALLOY');
    return;
  }
  inventory.crystal--;
  inventory.alloy--;
  supplies.oxygenCells++;
  updateInventory();
  showToast('OXYGEN CANISTER CRAFTED · READY WHEN YOU ARE');
}

function useOxygen() {
  if (supplies.oxygenCells < 1 || player.oxygen >= 99) return;
  supplies.oxygenCells--;
  player.oxygen = Math.min(100, player.oxygen + 40);
  updateInventory();
  showToast('LIFE SUPPORT RESTORED · OXYGEN +40%');
}

function buyEngineUpgrade() {
  if (engineLevel >= 3 || inventory.crystal < 3 || inventory.alloy < 2 || (player.ship && !dockedStation)) return;
  inventory.crystal -= 3;
  inventory.alloy -= 2;
  engineLevel++;
  player.speed += 3;
  updateInventory();
  updateDestinationButtons();
  showToast(`ENGINE TUNED · PIONEER MK ${['I', 'II', 'III'][engineLevel - 1]}`);
}

function collectedForPlanet(id) {
  let count = 0;
  for (const key of collected) if (key.startsWith(`${id}:`)) count++;
  return count;
}

function showToast(message) {
  ui.toast.textContent = message;
  ui.toast.classList.add('show');
  toastTimer = 2.7;
}

function travelTo(planet) {
  if (dockedStation) undockFromStation();
  if (!player.ship) {
    showToast('BOARD YOUR SHIP BEFORE CHARTING A NEW WORLD');
    return;
  }
  activePlanet = planet;
  updatePlanetNeighborhood();
  player.x = 0;
  player.z = -8;
  player.yaw = 0;
  buildWorld();
  player.shipY = terrainHeight(0, -8) + 4.05;
  player.health = Math.max(player.health, 75);
  player.shield = 100;
  player.oxygen = 100;
  updatePlanetCard();
  updateDestinationButtons();
  updateInventory();
  showToast(`TOUCHDOWN · ${planet.name}`);
}

function currentTarget() {
  let closest = null;
  let distance = Infinity;
  if (dockedStation) {
    const airlockDistance = Math.hypot(player.x - stationPosition.x, player.z - (stationPosition.z + 12.5));
    let closest = airlockDistance < 3.2
      ? { type: 'airlock', distance: airlockDistance, text: 'RETURN TO SHIP' }
      : null;
    for (const console of station.userData.consoles) {
      const consoleDistance = Math.hypot(player.x - (stationPosition.x + console.x), player.z - (stationPosition.z + console.z));
      if (consoleDistance < 3 && (!closest || consoleDistance < closest.distance)) {
        closest = { type: 'station-console', console, distance: consoleDistance, text: console.label };
      }
    }
    return closest;
  }
  if (shipInteriorMode) {
    const local = shipLocalPosition(player.x, player.z);
    if (local.z < -8.7 && Math.abs(local.x) < 1.8) {
      return { type: 'cockpit-seat', distance: Math.abs(local.z + 10), text: 'TAKE THE PILOT SEAT' };
    }
    if (local.z > 10.1 && Math.abs(local.x) < 2.8) {
      return { type: 'ship-airlock', distance: Math.abs(local.z - 11.5), text: 'EXIT SHIP' };
    }
    if (local.z > 6.7 && local.z < 10.2 && Math.abs(local.x) < 2) {
      return { type: 'ship-systems', distance: Math.hypot(local.x, local.z - 8.5), text: 'SERVICE SHIP SYSTEMS' };
    }
    return null;
  }
  if (player.ship) {
    if (spaceFlight) return null;
    const d = Math.hypot(player.x - ship.position.x, player.z - ship.position.z);
    if (d < 14 && player.shipY <= terrainHeight(player.x, player.z) + 8) {
      closest = { type: 'ship-exit', distance: d, text: 'LEAVE COCKPIT · EXPLORE SHIP' };
    }
    return closest;
  }
  const shipAirlock = shipWorldPoint(0, 0, 2.84 * ship.userData.shipScale);
  const shipDistance = Math.hypot(player.x - shipAirlock.x, player.z - shipAirlock.z);
  if (shipDistance < 5.5) {
    closest = { type: 'ship-board', distance: shipDistance, text: 'BOARD SHIP · AIRLOCK' };
    distance = shipDistance;
  }
  for (const resource of resources) {
    if (resource.userData.collected) continue;
    const d = Math.hypot(player.x - resource.userData.worldX, player.z - resource.userData.worldZ);
    if (d < 3.6 && d < distance) {
      closest = { type: 'resource', object: resource, distance: d, text: `COLLECT ${activePlanet.resource.toUpperCase()}` };
      distance = d;
    }
  }
  return closest;
}

function shipLocalPosition(x, z) {
  const relative = new THREE.Vector3(x - ship.position.x, 0, z - ship.position.z);
  return relative.applyQuaternion(ship.quaternion.clone().invert());
}

function shipWorldPoint(x, y, z) {
  return new THREE.Vector3(x, y, z).applyQuaternion(ship.quaternion).add(ship.position);
}

function setShipInteriorVisible(visible) {
  ship.userData.interior.visible = visible;
  ship.userData.cockpit.visible = !visible && cameraMode === 1;
  for (const part of ship.userData.exteriorParts) part.visible = !visible;
  for (const light of ship.userData.engineLights) light.visible = !visible;
}

function enterShipInterior(atCockpit = false) {
  shipInteriorMode = true;
  player.ship = false;
  ui.missionHint.textContent = 'Walk the crew deck · engineering, research, quarters and airlock';
  atmosphericVelocity.set(0, 0, 0);
  player.pitch = 0;
  setShipInteriorVisible(true);
  const local = atCockpit ? new THREE.Vector3(0, ship.userData.interiorFloor + 1.72, -10.2) : new THREE.Vector3(0, ship.userData.interiorFloor + 1.72, 11.5);
  const position = shipWorldPoint(local.x, local.y, local.z);
  player.x = position.x;
  player.y = position.y;
  player.z = position.z;
  player.yaw = ship.rotation.y;
}

function exitShipInterior() {
  shipInteriorMode = false;
  ui.missionHint.textContent = 'Use the pilot seat to fly, or return to the surface through the airlock';
  setShipEngineState(ship, false);
  setShipInteriorVisible(false);
  const position = shipWorldPoint(0, 0, 14.5);
  player.x = position.x;
  player.z = position.z;
  player.y = terrainHeight(player.x, player.z) + 1.72;
  player.yaw = ship.rotation.y;
}

function stationContainsPoint(x, z) {
  if (!station || !stationPosition) return false;
  const localX = x - stationPosition.x;
  const localZ = z - stationPosition.z;
  const inside = station.userData.walkableAreas.some(area =>
    localX >= area.minX && localX <= area.maxX && localZ >= area.minZ && localZ <= area.maxZ
  );
  if (!inside) return false;
  return !station.userData.obstacles.some(obstacle =>
    localX >= obstacle.minX && localX <= obstacle.maxX && localZ >= obstacle.minZ && localZ <= obstacle.maxZ
  );
}

function moveStationPlayer(dx, dz) {
  const nextX = player.x + dx;
  if (stationContainsPoint(nextX, player.z)) player.x = nextX;
  const nextZ = player.z + dz;
  if (stationContainsPoint(player.x, nextZ)) player.z = nextZ;
}

function dockAtStation() {
  if (!station || !stationPosition) return;
  dockedStation = true;
  shipInteriorMode = false;
  spaceFlight = false;
  spaceVelocity.set(0, 0, 0);
  atmosphericVelocity.set(0, 0, 0);
  if (ship) ship.visible = false;
  world.visible = false;
  spaceSystem.visible = true;
  station.userData.interior.visible = true;
  station.userData.exterior.visible = false;
  player.ship = false;
  player.x = stationPosition.x;
  player.y = stationPosition.y + 1.72;
  player.z = stationPosition.z + 12.5;
  player.yaw = 0;
  player.pitch = 0;
  if (!renderer.xr.isPresenting) {
    camera.position.set(player.x, player.y, player.z);
    camera.rotation.set(0, 0, 0);
  }
  ui.mode.textContent = 'WAYFARER STATION';
  ui.missionHint.textContent = 'Explore the habitat garden, medical bay and station concourse';
  ui.shipHud.classList.remove('visible');
  ui.reticle.classList.toggle('active', isLocked || fallbackPlaying || touchPlaying);
  updateDestinationButtons();
  showToast('DOCKING CLAMPS SECURE · WELCOME ABOARD');
}

function undockFromStation() {
  if (!station || !stationPosition) return;
  dockedStation = false;
  station.userData.interior.visible = false;
  station.userData.exterior.visible = true;
  player.ship = true;
  spaceFlight = true;
  spaceVelocity.set(0, 0, 0);
  player.x = stationPosition.x;
  player.shipY = stationPosition.y;
  player.z = stationPosition.z + 39;
  player.yaw = Math.PI;
  player.pitch = 0;
  ui.missionHint.textContent = 'Thrust clear of the station · fly toward a world to land';
  ship.visible = true;
  ship.position.set(player.x, player.shipY, player.z);
  ship.rotation.set(0, player.yaw, 0);
  world.visible = false;
  spaceSystem.visible = true;
  cameraMode = 1;
  updateDestinationButtons();
  showToast('AIRLOCK SEALED · THRUST TO CLEAR THE STATION');
}

function findStationTarget() {
  if (!stationPosition || !player.ship) return null;
  const target = new THREE.Vector3(stationPosition.x, stationPosition.y, stationPosition.z + 35);
  const position = new THREE.Vector3(player.x, player.shipY, player.z);
  const offset = target.clone().sub(position);
  const distance = offset.length();
  const bearing = Math.atan2(offset.x, -offset.z) - player.yaw;
  const direction = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'];
  const marker = direction[Math.round((((bearing % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8];
  return {
    distance,
    marker,
    text: 'DOCK WITH WAYFARER STATION',
    guidance: distance < 24
      ? 'WAYFARER STATION · DOCKING RANGE · PRESS E'
      : `WAYFARER STATION · ${Math.round(distance)} M · ${marker}${offset.y > 20 ? ' ABOVE' : offset.y < -20 ? ' BELOW' : ''}`
  };
}

function enterSpaceFlight() {
  if (spaceFlight) return;
  dockedStation = false;
  spaceFlight = true;
  underwater = false;
  spaceVelocity.set(0, 0, 0);
  if (ship?.parent === world) {
    world.remove(ship);
    scene.add(ship);
  }
  world.visible = false;
  if (skyDome) skyDome.visible = false;
  if (cloudSystem) cloudSystem.visible = false;
  distantSystem.visible = false;
  scene.background = createDeepSpaceBackground();
  scene.fog = null;
  const stars = scene.getObjectByName('stars');
  if (stars) stars.material.opacity = .9;
  createSpaceSystem();
  ui.mode.textContent = 'DEEP SPACE';
  ui.missionHint.textContent = 'Aim toward a world and fly to land';
  ui.controlHint.innerHTML = '<span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span>THRUST</span><i></i><span class="keycap">SHIFT</span><span>BOOST</span><i></i><span class="keycap">M</span><span>CHART</span>';
  showToast('ORBIT REACHED · FLY TOWARD A PLANET TO LAND');
}

function findSpaceTarget() {
  const forward = new THREE.Vector3(
    -Math.sin(player.yaw) * Math.cos(player.pitch),
    Math.sin(player.pitch),
    -Math.cos(player.yaw) * Math.cos(player.pitch)
  );
  const position = new THREE.Vector3(player.x, player.shipY, player.z);
  let best = null;
  for (const planet of planets) {
    if (planet.id === activePlanet.id) continue;
    const offset = spacePlanetPositions[planet.id].clone().sub(position);
    const distance = offset.length();
    const alignment = forward.dot(offset.normalize());
    if (alignment < .58 || (best && alignment <= best.alignment)) continue;
    best = { planet, distance, alignment };
  }
  return best;
}

function beginAtmosphericEntry(planet) {
  keys.clear();
  if (ship?.parent === scene) {
    scene.remove(ship);
    disposeTree(ship);
  }
  activePlanet = planet;
  updatePlanetNeighborhood();
  spaceFlight = false;
  spaceVelocity.set(0, 0, 0);
  player.x = 0;
  player.z = -8;
  player.yaw = 0;
  player.pitch = 0;
  player.ship = true;
  player.shipY = terrainHeight(0, -8) + 84;
  player.health = Math.max(player.health, 75);
  player.shield = 100;
  player.oxygen = 100;
  buildWorld();
  ship.position.set(player.x, player.shipY, player.z);
  updatePlanetCard();
  updateDestinationButtons();
  updateInventory();
  ui.missionHint.textContent = 'Descend through the cloud layer to land';
  showToast(`ATMOSPHERIC ENTRY · DESCEND THROUGH CLOUDS`);
}

function findNearbyCreature(maxDistance = 14) {
  let nearest = null;
  let distance = maxDistance;
  for (const creature of creatures) {
    if (discoveries.has(creature.userData.scanId)) continue;
    const worldX = creature.parent.position.x + creature.position.x;
    const worldZ = creature.parent.position.z + creature.position.z;
    const d = Math.hypot(player.x - worldX, player.z - worldZ);
    if (d < distance) {
      nearest = creature;
      distance = d;
    }
  }
  return nearest ? { creature: nearest, distance } : null;
}

function scanCreature() {
  const nearby = findNearbyCreature();
  if (!nearby) {
    showToast('NO UNDOCUMENTED LIFEFORM IN SCANNER RANGE');
    return;
  }
  const { creature } = nearby;
  discoveries.add(creature.userData.scanId);
  ui.discoveryCount.textContent = discoveries.size;
  ui.guideStatus.textContent = 'FIELD ACTIVE';
  renderInventory();
  showToast(`LIFEFORM LOGGED · ${creature.userData.species.toUpperCase()}`);
  if (!muted) playPickupSound();
}

function interact() {
  if (spaceFlight) {
    const target = findStationTarget();
    if (target && target.distance < 24) dockAtStation();
    return;
  }
  const target = currentTarget();
  if (!target) return;
  if (target.type === 'airlock') {
    undockFromStation();
    return;
  }
  if (target.type === 'station-console') {
    const service = target.console;
    if (service.action === 'trade') {
      if (inventory.ice < 2) {
        showToast('EXCHANGE NEEDS 2 FROST GLASS');
        return;
      }
      inventory.ice -= 2;
      inventory.alloy++;
      updateInventory();
      showToast('EXCHANGE COMPLETE · 2 FROST GLASS → 1 STAR ALLOY');
    } else if (service.action === 'garden') {
      const packCount = Object.values(inventory).reduce((sum, value) => sum + value, 0) + supplies.oxygenCells;
      if (packCount >= 24) {
        showToast('BACKPACK FULL · MAKE ROOM BEFORE HARVESTING');
        return;
      }
      inventory.ice++;
      updateInventory();
      showToast('HYDROPONIC SAMPLE SECURED · +1 FROST GLASS');
    } else if (service.action === 'navigation') {
      openChart();
    } else if (service.action === 'research') {
      const packCount = Object.values(inventory).reduce((sum, value) => sum + value, 0) + supplies.oxygenCells;
      if (researchedWorlds.has(activePlanet.id)) {
        showToast(`${activePlanet.name} SURVEY ALREADY LOGGED`);
        return;
      }
      if (packCount >= 24) {
        showToast('BACKPACK FULL · MAKE ROOM FOR THE SURVEY SAMPLE');
        return;
      }
      researchedWorlds.add(activePlanet.id);
      inventory.crystal++;
      updateInventory();
      showToast(`SURVEY DATA LOGGED · +1 SUN CRYSTAL · ${activePlanet.name}`);
    } else if (service.action === 'engineering') {
      player.health = 100;
      player.shield = 100;
      player.oxygen = 100;
      ship.userData.power = 100;
      ship.userData.hullIntegrity = 100;
      setShipEngineState(ship, true);
      updateVitals();
      if (engineLevel < 3 && inventory.crystal >= 3 && inventory.alloy >= 2) buyEngineUpgrade();
      else showToast('ENGINEERING SERVICE COMPLETE · HULL & POWER RESTORED');
    } else {
      player.health = 100;
      player.shield = 100;
      player.oxygen = 100;
      updateVitals();
      showToast('MEDICAL SERVICE COMPLETE · SUIT FULLY RESTORED');
    }
    return;
  }
  if (target.type === 'ship-exit') {
    enterShipInterior(true);
    showToast('COCKPIT HATCH OPEN · EXPLORE THE SHIP');
    updateDestinationButtons();
    return;
  }
  if (target.type === 'ship-board') {
    enterShipInterior(false);
    showToast('AIRLOCK CYCLED · WELCOME ABOARD');
    return;
  }
  if (target.type === 'ship-airlock') {
    exitShipInterior();
    showToast('AIRLOCK CYCLED · YOU ARE BACK ON THE SURFACE');
    return;
  }
  if (target.type === 'cockpit-seat') {
    shipInteriorMode = false;
    player.ship = true;
    atmosphericVelocity.set(0, 0, 0);
    player.x = ship.position.x;
    player.z = ship.position.z;
    player.shipY = ship.position.y;
    player.yaw = ship.rotation.y;
    ship.userData.interior.visible = false;
    ship.userData.cockpit.visible = cameraMode === 1;
    for (const part of ship.userData.exteriorParts) part.visible = true;
    showToast('FLIGHT SYSTEMS ONLINE · READY FOR TAKEOFF');
    updateDestinationButtons();
    return;
  }
  if (target.type === 'ship-systems') {
    ship.userData.power = 100;
    ship.userData.hullIntegrity = 100;
    setShipEngineState(ship, true);
    showToast('SHIP SYSTEMS REPAIRED · POWER & HULL RESTORED');
    return;
  }
  const resource = target.object;
  const key = resource.userData.id;
  const backpackCount = Object.values(inventory).reduce((sum, value) => sum + value, 0) + supplies.oxygenCells;
  if (backpackCount >= 24) {
    showToast('BACKPACK FULL · OPEN YOUR PACK TO MAKE ROOM');
    return;
  }
  if (collected.has(key)) return;
  collected.add(key);
  resource.userData.collected = true;
  inventory[activePlanet.resource] += 1;
  resource.parent?.remove(resource);
  showToast(`+1 ${activePlanet.crystalName.toUpperCase()} · SAMPLE SECURED`);
  updateInventory();
  if (muted) return;
  playPickupSound();
}

let audioContext;
function playPickupSound() {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(660, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(990, audioContext.currentTime + .12);
    gain.gain.setValueAtTime(.045, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(.001, audioContext.currentTime + .22);
    oscillator.connect(gain).connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + .23);
  } catch (error) {
    console.warn('Pickup sound could not be played.', error);
  }
}

function startAmbience() {
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === 'suspended') audioContext.resume();
    if (ambienceGain) {
      ambienceGain.gain.setTargetAtTime(muted ? 0 : .035, audioContext.currentTime, .35);
      return;
    }
    ambienceGain = audioContext.createGain();
    ambienceGain.gain.value = muted ? 0 : .035;
    const filter = audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 380;
    filter.connect(ambienceGain).connect(audioContext.destination);
    for (const [frequency, volume] of [[55, .12], [82.4, .05], [110, .025]]) {
      const oscillator = audioContext.createOscillator();
      const voiceGain = audioContext.createGain();
      oscillator.type = 'sine';
      oscillator.frequency.value = frequency;
      voiceGain.gain.value = volume;
      oscillator.connect(voiceGain).connect(filter);
      oscillator.start();
    }
  } catch (error) {
    console.warn('Ambient audio could not be started.', error);
  }
}

function requestLock() {
  if (window.matchMedia('(pointer: coarse)').matches) {
    touchPlaying = true;
    ui.lock.classList.add('hidden');
    ui.pause.classList.add('hidden');
    ui.reticle.classList.toggle('active', !player.ship);
    $('#touch-controls').classList.add('visible');
    return;
  }
  if (preferFallback || typeof renderer.domElement.requestPointerLock !== 'function') {
    fallbackPlaying = true;
    ui.lock.classList.add('hidden');
    ui.pause.classList.add('hidden');
    ui.reticle.classList.toggle('active', !player.ship);
    return;
  }
  if (document.pointerLockElement !== renderer.domElement) {
    try {
      const request = renderer.domElement.requestPointerLock();
      if (request && typeof request.catch === 'function') request.catch(startFallback);
    } catch (error) {
      startFallback();
    }
  }
}

function onPointerLockChange() {
  isLocked = document.pointerLockElement === renderer.domElement;
  if (isLocked) fallbackPlaying = false;
  ui.lock.classList.toggle('hidden', Boolean(window.gameStarted) || isLocked);
  ui.pause.classList.toggle('hidden', isLocked || fallbackPlaying || touchPlaying || !window.gameStarted || chartOpen || inventoryOpen);
  ui.chartOverlay.classList.toggle('hidden', !chartOpen);
  ui.inventoryOverlay.classList.toggle('hidden', !inventoryOpen);
  ui.reticle.classList.toggle('active', (isLocked || fallbackPlaying) && !player.ship);
}

function onMouseMove(event) {
  if (!isLocked) return;
  player.yaw -= event.movementX * .0024;
  player.pitch = THREE.MathUtils.clamp(player.pitch - event.movementY * .0018, -1.15, 1.15);
}

function updateXRInput() {
  xrInput.moveX = 0;
  xrInput.moveY = 0;
  xrInput.turnX = 0;
  xrInput.turnY = 0;
  const session = renderer.xr.getSession();
  if (!session) return;
  for (const source of session.inputSources) {
    if (!source.gamepad) continue;
    const axes = source.gamepad.axes;
    const axisX = axes.length >= 4 ? axes[2] : axes[0];
    const axisY = axes.length >= 4 ? axes[3] : axes[1];
    if (source.handedness === 'left' || !session.inputSources.some(input => input.handedness === 'left')) {
      xrInput.moveX = Math.abs(axisX) > .16 ? axisX : 0;
      xrInput.moveY = Math.abs(axisY) > .16 ? axisY : 0;
    } else if (source.handedness === 'right') {
      xrInput.turnX = Math.abs(axisX) > .16 ? axisX : 0;
      xrInput.turnY = Math.abs(axisY) > .16 ? axisY : 0;
    }
  }
}

function updateXRReferenceSpace() {
  if (!renderer.xr.isPresenting || !xrBaseReferenceSpace) return;
  let referenceX = player.x;
  let referenceZ = player.z;
  let floorY = dockedStation
    ? stationPosition.y
    : shipInteriorMode
      ? ship.position.y + ship.userData.interiorFloor
    : player.ship
      ? player.shipY - .75
      : terrainHeight(player.x, player.z);
  if (player.ship && !spaceFlight && cameraMode === 1) {
    const cockpitPosition = shipWorldPoint(0, .15, -2.5 * ship.userData.shipScale + 1.45);
    referenceX = cockpitPosition.x;
    referenceZ = cockpitPosition.z;
    floorY = ship.position.y - 1.45;
  }
  const key = `${referenceX.toFixed(2)},${floorY.toFixed(2)},${referenceZ.toFixed(2)}`;
  if (key === xrReferenceOffsetKey) return;
  xrReferenceOffsetKey = key;
  const offset = new XRRigidTransform({ x: -referenceX, y: -floorY, z: -referenceZ });
  renderer.xr.setReferenceSpace(xrBaseReferenceSpace.getOffsetReferenceSpace(offset));
}

function startFallback() {
  if (preferFallback) return;
  preferFallback = true;
  fallbackPlaying = true;
  ui.lock.classList.add('hidden');
  ui.pause.classList.add('hidden');
  ui.reticle.classList.toggle('active', !player.ship);
  $('#start-note').textContent = 'CLICK & DRAG TO LOOK · WASD MOVE · E TO INTERACT';
  showToast('DRAG TO LOOK · WASD TO MOVE');
}

function shipInteriorContainsPoint(x, z) {
  const local = shipLocalPosition(x, z);
  const inside = (minX, maxX, minZ, maxZ) =>
    local.x >= minX && local.x <= maxX && local.z >= minZ && local.z <= maxZ;
  const inDeck = inside(-4.8, 4.8, -13.1, -7.65)
    || inside(-1.9, 1.9, -8, 10.7)
    || inside(-5.4, -1.7, -7.9, -3.2)
    || inside(1.7, 5.4, -7.9, -3.2)
    || inside(-5.4, -1.7, -2.7, 2)
    || inside(1.7, 5.4, -2.7, 2)
    || inside(-5.4, -1.7, 2.4, 7.1)
    || inside(1.7, 5.4, 2.4, 7.1)
    || inside(-3.7, 3.7, 6, 11)
    || inside(-2.5, 2.5, 10.4, 13.2);
  if (!inDeck) return false;
  return !ship.userData.interiorObstacles.some(obstacle =>
    local.x >= obstacle.minX && local.x <= obstacle.maxX && local.z >= obstacle.minZ && local.z <= obstacle.maxZ
  );
}

function moveShipInteriorPlayer(dx, dz) {
  const nextX = player.x + dx;
  if (shipInteriorContainsPoint(nextX, player.z)) player.x = nextX;
  const nextZ = player.z + dz;
  if (shipInteriorContainsPoint(player.x, nextZ)) player.z = nextZ;
}

function updatePlayer(delta) {
  updateXRInput();
  if (renderer.xr.isPresenting && !player.ship) {
    const xrForward = new THREE.Vector3();
    renderer.xr.getCamera(camera).getWorldDirection(xrForward);
    xrTurnOffset -= xrInput.turnX * 1.8 * delta;
    player.yaw = Math.atan2(-xrForward.x, -xrForward.z) + xrTurnOffset;
  }
  const forward = THREE.MathUtils.clamp(
    (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0) - xrInput.moveY,
    -1, 1
  );
  const side = THREE.MathUtils.clamp(
    (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0) + xrInput.moveX,
    -1, 1
  );
  if (renderer.xr.isPresenting && player.ship) {
    player.yaw -= xrInput.turnX * 1.8 * delta;
    player.pitch = THREE.MathUtils.clamp(player.pitch - xrInput.turnY * 1.45 * delta, -1.15, 1.15);
  }
  const moving = forward !== 0 || side !== 0;
  const boost = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const sin = Math.sin(player.yaw), cos = Math.cos(player.yaw);
  if (player.ship) {
    if (spaceFlight) {
      const direction = new THREE.Vector3(-sin * Math.cos(player.pitch), Math.sin(player.pitch), -cos * Math.cos(player.pitch));
      const right = new THREE.Vector3(cos, 0, -sin);
      const vertical = (keys.has('Space') ? 1 : 0) - (keys.has('ControlLeft') || keys.has('ControlRight') ? 1 : 0);
      const acceleration = ship.userData.engineOn
        ? (boost ? 42 : 16) * (1 + (engineLevel - 1) * .18) * ship.userData.throttle
        : 0;
      spaceVelocity.addScaledVector(direction, forward * acceleration * delta);
      spaceVelocity.addScaledVector(right, side * acceleration * .65 * delta);
      spaceVelocity.y += vertical * acceleration * .65 * delta;
      spaceVelocity.multiplyScalar(Math.exp(-(ship.userData.flightAssist ? .38 : .055) * delta));
      spaceVelocity.clampLength(0, boost ? 96 : 52);
      player.x += spaceVelocity.x * delta;
      player.shipY += spaceVelocity.y * delta;
      player.z += spaceVelocity.z * delta;
      ship.position.set(player.x, player.shipY, player.z);
      const stationTarget = findStationTarget();
      for (const planet of planets) {
        if (planet.id === activePlanet.id) continue;
        if (stationTarget?.distance > 90 && ship.position.distanceTo(spacePlanetPositions[planet.id]) < 190) {
          beginAtmosphericEntry(planet);
          return;
        }
      }
      const targetPlanet = findSpaceTarget();
      const guidance = stationTarget
        ? stationTarget.guidance
        : targetPlanet
          ? `FLY TOWARD ${targetPlanet.planet.name} · ${Math.round(targetPlanet.distance)} KM`
          : 'TURN TOWARD A PLANET · THRUST TO LAND';
      if (ui.missionHint.textContent !== guidance) ui.missionHint.textContent = guidance;
    } else {
      const acceleration = ship.userData.engineOn
        ? (boost ? 25 : 11) * (1 + (engineLevel - 1) * .18) * ship.userData.throttle
        : 0;
      atmosphericVelocity.x += (-sin * forward + cos * side) * acceleration * delta;
      atmosphericVelocity.z += (-cos * forward - sin * side) * acceleration * delta;
      atmosphericVelocity.multiplyScalar(Math.exp(-(ship.userData.flightAssist ? 2.4 : .12) * delta));
      atmosphericVelocity.clampLength(0, boost ? 28 : 18);
      player.x += atmosphericVelocity.x * delta;
      player.z += atmosphericVelocity.z * delta;
      if (ship.userData.engineOn && keys.has('Space')) player.shipY += 13 * delta;
      if (ship.userData.engineOn && (keys.has('ControlLeft') || keys.has('ControlRight'))) player.shipY -= 13 * delta;
      const groundHeight = terrainHeight(player.x, player.z);
      player.shipY = Math.max(groundHeight + 4.05, Math.min(groundHeight + 96, player.shipY));
      ship.position.set(player.x, player.shipY, player.z);
      if (player.shipY - groundHeight >= 88) enterSpaceFlight();
    }
    ship.rotation.y = player.yaw;
    ship.rotation.x = spaceFlight ? player.pitch : THREE.MathUtils.lerp(ship.rotation.x, side * -.13, .08);
    ship.rotation.z = THREE.MathUtils.lerp(ship.rotation.z, forward * -.07, .08);
    ship.userData.cockpit.visible = cameraMode === 1;
    for (const part of ship.userData.exteriorParts) part.visible = cameraMode !== 1;
    for (const light of ship.userData.engineLights) light.visible = cameraMode !== 1 && ship.userData.engineOn;
    shipLight.intensity = spaceFlight || player.shipY > terrainHeight(player.x, player.z) + 1.4 ? .8 : 0;
    ui.shipHud.classList.add('visible');
    ui.mode.textContent = spaceFlight ? 'INTERPLANETARY FLIGHT' : cameraMode === 1 ? 'SHIP · COCKPIT' : 'SHIP · EXTERIOR';
    const altitude = spaceFlight ? Math.round(spaceVelocity.length()) : Math.round(player.shipY - terrainHeight(player.x, player.z));
    ui.altitudeLabel.textContent = spaceFlight ? 'VELOCITY' : 'ALTITUDE';
    ui.altitude.innerHTML = spaceFlight ? `${altitude} <small>M/S</small>` : `${String(altitude).padStart(2, '0')} <small>M</small>`;
    ui.altitudeFill.style.width = `${Math.max(4, Math.min(100, altitude / 96 * 100))}%`;
    ui.viewText.textContent = cameraMode === 1 ? 'COCKPIT VIEW' : 'FOLLOW CAM';
    $('#ship-speed').textContent = String(Math.round(spaceFlight ? spaceVelocity.length() : atmosphericVelocity.length())).padStart(3, '0');
    $('#ship-heading').textContent = `${String(Math.round(((player.yaw * 180 / Math.PI) % 360 + 360) % 360)).padStart(3, '0')}°`;
    $('#ship-power').textContent = `${Math.round(ship.userData.power)}%`;
    $('#ship-hull').textContent = `${Math.round(ship.userData.hullIntegrity)}%`;
    $('#ship-engine').textContent = ship.userData.engineOn ? 'ONLINE' : 'OFF';
    $('#ship-engine').classList.toggle('warning', !ship.userData.engineOn);
    $('#ship-assist').textContent = ship.userData.flightAssist ? 'ON' : 'OFF';
    $('#ship-gear').textContent = ship.userData.landingGearDown ? 'DOWN' : 'UP';
    $('#ship-throttle').textContent = `${Math.round(ship.userData.throttle * 100)}%`;
    if (!renderer.xr.isPresenting) {
      if (cameraMode === 0) {
        const target = new THREE.Vector3(player.x, player.shipY + .6, player.z);
        const offset = new THREE.Vector3(Math.sin(player.yaw) * player.zoom, 3.4, Math.cos(player.yaw) * player.zoom);
        camera.position.lerp(target.clone().add(offset), 1 - Math.exp(-5 * delta));
        camera.lookAt(target.x, target.y, target.z);
      } else {
        const cockpitPosition = shipWorldPoint(0, .15, -2.5 * ship.userData.shipScale + 1.45);
        camera.position.lerp(cockpitPosition, 1 - Math.exp(-8 * delta));
        camera.rotation.order = 'YXZ';
        camera.rotation.y = player.yaw;
        camera.rotation.x = player.pitch;
      }
    }
    updateShipSystems(ship, delta, spaceFlight ? spaceVelocity.length() : atmosphericVelocity.length(), player.yaw * 180 / Math.PI);
    ui.controlHint.innerHTML = spaceFlight
      ? '<span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span>THRUST</span><i></i><span class="keycap">SHIFT</span><span>BOOST</span><i></i><span class="keycap">SPACE</span><span>RISE</span><i></i><span class="keycap">CTRL</span><span>FALL</span>'
      : '<span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span>FLY</span><i></i><span class="keycap">SPACE</span><span>ASCEND</span><i></i><span class="keycap">CTRL</span><span>LAND</span><i></i><span class="keycap">M</span><span>CHART</span>';
  } else {
    const speed = dockedStation ? boost ? 4.4 : 2.45 : shipInteriorMode ? boost ? 7.4 : 5.1 : boost ? 15 : 7.5;
    const dx = (-sin * forward + cos * side) * speed * delta;
    const dz = (-cos * forward - sin * side) * speed * delta;
    if (dockedStation) {
      moveStationPlayer(dx, dz);
      player.y = stationPosition.y + 1.72;
    } else if (shipInteriorMode) {
      moveShipInteriorPlayer(dx, dz);
      player.y = ship.position.y + ship.userData.interiorFloor + 1.72;
    } else {
      player.x += dx;
      player.z += dz;
      player.y = terrainHeight(player.x, player.z) + 1.72 + (moving ? Math.abs(Math.sin(performance.now() * .012)) * .055 : 0);
    }
    if (!renderer.xr.isPresenting) {
      camera.position.set(player.x, player.y, player.z);
      camera.rotation.order = 'YXZ';
      camera.rotation.y = player.yaw;
      camera.rotation.x = player.pitch;
    }
    ui.shipHud.classList.remove('visible');
    ui.mode.textContent = dockedStation ? 'WAYFARER STATION' : shipInteriorMode ? 'SHIP · CREW DECK' : 'ON FOOT';
    ui.viewText.textContent = dockedStation ? 'WAYFARER STATION' : shipInteriorMode ? 'SHIP INTERIOR' : 'CLICK TO EXPLORE';
    ui.controlHint.innerHTML = dockedStation
      ? '<span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span>EXPLORE</span><i></i><span class="keycap">E</span><span>USE AIRLOCK</span><i></i><span>GARDEN · LAB · OBSERVATORY</span>'
      : shipInteriorMode
        ? '<span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span>WALK THE DECK</span><i></i><span class="keycap">E</span><span>USE CONSOLE / AIRLOCK</span>'
      : '<span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span>MOVE</span><i></i><span class="keycap">E</span><span>USE</span><i></i><span class="keycap">F</span><span>SCAN</span><i></i><span class="keycap">T</span><span>TOOL</span><i></i><span class="keycap">G</span><span>SCULPT</span><i></i><span class="keycap">[ ]</span><span>SIZE</span>';
  }
  if (!spaceFlight && !dockedStation && !shipInteriorMode) updateTerrainChunks();
  document.body.classList.toggle('cockpit-view', player.ship && cameraMode === 1 && !spaceFlight);
  updateXRReferenceSpace();
  const coordinate = value => value < 0 ? `-${String(Math.abs(value)).padStart(2, '0')}` : String(value).padStart(3, '0');
  ui.coordinates.textContent = `X ${coordinate(Math.round(player.x))} · Z ${coordinate(Math.round(player.z))}`;
  if (!player.ship) ui.altitudeFoot.textContent = `ALT ${String(Math.max(1, Math.round(player.y - terrainHeight(player.x, player.z)))).padStart(2, '0')}M`;
}

function updateInteractions() {
  if (spaceFlight) {
    const stationTarget = findStationTarget();
    if (stationTarget && stationTarget.distance < 24) {
      ui.prompt.classList.toggle('visible', isLocked || fallbackPlaying || touchPlaying || renderer.xr.isPresenting);
      ui.promptKey.textContent = 'E';
      ui.promptText.textContent = stationTarget.text;
      ui.reticle.classList.add('target');
      return;
    }
    const target = findSpaceTarget();
    const approaching = target && target.distance < 180;
    ui.prompt.classList.toggle('visible', Boolean(approaching));
    ui.promptKey.textContent = 'AUTO';
    ui.promptText.textContent = approaching ? `ATMOSPHERIC ENTRY · ${target.planet.name}` : '';
    ui.reticle.classList.toggle('target', Boolean(approaching));
    return;
  }
  const target = currentTarget();
  const nearbyCreature = !target && !player.ship && !shipInteriorMode && !dockedStation ? findNearbyCreature(11) : null;
  const showPrompt = Boolean(target || nearbyCreature) && (isLocked || fallbackPlaying || touchPlaying || renderer.xr.isPresenting);
  ui.prompt.classList.toggle('visible', showPrompt);
  ui.reticle.classList.toggle('target', target?.type === 'resource');
  ui.promptKey.textContent = target ? 'E' : 'F';
  if (target) ui.promptText.textContent = target.text;
  else if (nearbyCreature) ui.promptText.textContent = `SCAN ${nearbyCreature.creature.userData.species.toUpperCase()}`;
  if (!player.ship && !shipInteriorMode && !missionComplete && !dockedStation) {
    const remaining = resources.filter(resource => !resource.userData.collected);
    if (!remaining.length) {
      ui.missionHint.textContent = 'All samples gathered here — choose another world';
      return;
    }
    let nearest = null;
    let distance = Infinity;
    for (const resource of remaining) {
      const d = Math.hypot(player.x - resource.userData.worldX, player.z - resource.userData.worldZ);
      if (d < distance) {
        nearest = resource;
        distance = d;
      }
    }
    if (nearest) {
      const angle = Math.atan2(nearest.userData.worldX - player.x, -(nearest.userData.worldZ - player.z)) - player.yaw;
      const direction = ['↑', '↗', '→', '↘', '↓', '↙', '←', '↖'][Math.round((((angle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4)) % 8];
      ui.missionHint.textContent = distance < 3.6 ? 'Sample in reach — press E to collect' : `Nearest sample · ${Math.round(distance)}m ${direction}`;
    }
  }
}

function updateUnderwaterEffects() {
  if ((dockedStation || shipInteriorMode) && underwater) {
    underwater = false;
    scene.background = new THREE.Color(activePlanet.sky);
    if (planetaryFog) scene.fog = new THREE.Fog(planetaryFog.color, planetaryFog.near, planetaryFog.far);
    if (skyDome) skyDome.visible = true;
    if (cloudSystem) cloudSystem.visible = true;
    if (weatherParticles) weatherParticles.visible = true;
    meteorSystem.visible = true;
  }
  if (dockedStation || shipInteriorMode) return;
  const y = player.ship ? player.shipY : player.y;
  const dx = (player.x - 2) / 24;
  const dz = (player.z + 38) / 18;
  const waterFootprint = activePlanet.oceanWorld || dx * dx + dz * dz < 1;
  const submerged = !spaceFlight && activePlanet.hasWater && waterFootprint && y < waterSurfaceLevel - .35;
  if (submerged === underwater) {
    if (submerged) ui.mode.textContent = player.ship ? 'SHIP · SUBMERGED' : 'UNDERWATER';
    return;
  }
  underwater = submerged;
  if (submerged) {
    const color = activePlanet.waterColor || 0x4e9e9c;
    scene.background.setHex(color);
    scene.fog = new THREE.Fog(color, 3, 54);
    if (skyDome) skyDome.visible = false;
    if (cloudSystem) cloudSystem.visible = false;
    if (weatherParticles) weatherParticles.visible = false;
    meteorSystem.visible = false;
    ui.mode.textContent = player.ship ? 'SHIP · SUBMERGED' : 'UNDERWATER';
    showToast('SUBMERGED · LIFE SUPPORT ACTIVE');
  } else {
    scene.background.setHex(activePlanet.sky);
    if (planetaryFog) scene.fog = new THREE.Fog(planetaryFog.color, planetaryFog.near, planetaryFog.far);
    if (skyDome) skyDome.visible = !spaceFlight;
    if (cloudSystem) cloudSystem.visible = !spaceFlight;
    if (weatherParticles) weatherParticles.visible = !spaceFlight;
    meteorSystem.visible = true;
    showToast('SURFACE AIR · ATMOSPHERE RESTORED');
  }
}

function updateCreatures(delta, time) {
  for (const creature of creatures) {
    const data = creature.userData;
    data.turnTimer -= delta;
    if (data.turnTimer <= 0) {
      data.heading += (Math.random() - .5) * 1.7;
      data.turnTimer = 2.5 + Math.random() * 4;
    }
    const dx = creature.position.x - data.homeX;
    const dz = creature.position.z - data.homeZ;
    if (Math.hypot(dx, dz) > 4) {
      data.heading = Math.atan2(-dx, -dz) + (Math.random() - .5) * .35;
      data.turnTimer = 1.5;
    }
    const stride = data.speed * delta;
    creature.position.x -= Math.sin(data.heading) * stride;
    creature.position.z -= Math.cos(data.heading) * stride;
    creature.position.x = THREE.MathUtils.clamp(creature.position.x, 1, CHUNK_SIZE - 1);
    creature.position.z = THREE.MathUtils.clamp(creature.position.z, 1, CHUNK_SIZE - 1);
    const wx = creature.parent.position.x + creature.position.x;
    const wz = creature.parent.position.z + creature.position.z;
    const hover = data.kind === 2 ? 1.25 + Math.sin(time * 2 + data.phase) * .18 : Math.abs(Math.sin(time * 5 + data.phase)) * .035;
    creature.position.y = terrainHeight(wx, wz) + .05 + hover;
    creature.rotation.y = data.heading;
    for (const limb of data.limbs) {
      const swing = Math.sin(time * 5 + data.phase + (limb.front || limb.wing || 0) * Math.PI) * .22;
      if (limb.wing) limb.mesh.rotation.z = limb.wing * (.12 + Math.sin(time * 4 + data.phase) * .3);
      else limb.mesh.rotation.x = limb.base + swing * (limb.side || 1);
    }
    if (data.body) data.body.rotation.z = Math.sin(time * 4 + data.phase) * .025;
    if (data.head) data.head.rotation.x = Math.sin(time * 1.2 + data.phase) * .08;
  }
}

let oxygenWarning = false;
function updateSurvival(delta) {
  if (dockedStation) {
    player.oxygen = Math.min(100, player.oxygen + 12 * delta);
    player.shield = Math.min(100, player.shield + 12 * delta);
    player.health = Math.min(100, player.health + 5 * delta);
    updateVitals();
    return;
  }
  const shipDistance = ship ? Math.hypot(player.x - ship.position.x, player.z - ship.position.z) : Infinity;
  if (player.ship || shipInteriorMode || shipDistance < 10) {
    player.oxygen = Math.min(100, player.oxygen + 17 * delta);
    player.shield = Math.min(100, player.shield + 13 * delta);
    player.health = Math.min(100, player.health + 5 * delta);
  } else {
    const climateDrain = activePlanet.biome === 'glacier' ? 2.5
      : activePlanet.biome === 'volcanic' ? 1.9
        : activePlanet.biome === 'gas' ? 1.5
          : activePlanet.biome === 'toxic' || activePlanet.biome === 'radioactive' ? 1.8
            : activePlanet.biome === 'marsh' ? .8 : .28;
    const stormDrain = ['BLIZZARD', 'ACID RAIN', 'FALLOUT', 'ELECTRIC STORM'].includes(activePlanet.weatherType) ? 1.4 : 1;
    const drain = climateDrain * stormDrain + (underwater ? 1.4 : 0);
    player.oxygen = Math.max(0, player.oxygen - drain * delta);
    if (player.oxygen <= 0) {
      player.shield = Math.max(0, player.shield - 3.5 * delta);
      if (player.shield <= 0) player.health = Math.max(0, player.health - 2.5 * delta);
    }
  }
  if (player.oxygen < 25 && !oxygenWarning) {
    oxygenWarning = true;
    showToast('LOW OXYGEN · RETURN TO YOUR SHIP OR USE A CANISTER');
  }
  if (player.oxygen > 35) oxygenWarning = false;
  if (player.health <= 0) {
    player.health = 75;
    player.shield = 65;
    player.oxygen = 70;
    player.x = 2;
    player.z = -8;
    player.yaw = 0;
    player.y = terrainHeight(player.x, player.z) + 1.72;
    player.ship = false;
    if (ship) {
      ship.position.set(0, terrainHeight(0, -8) + 4.05, -8);
      player.shipY = ship.position.y;
    }
    showToast('SUIT SAFETY RECALL · BACK AT THE LANDING PAD');
  }
  updateVitals();
}

function animate() {
  const delta = Math.min(clock.getDelta(), .05);
  const playing = isLocked || fallbackPlaying || touchPlaying || renderer.xr.isPresenting;
  if (playing) {
    updatePlayer(delta);
    updateUnderwaterEffects();
    updateSurvival(delta);
  }
  const time = clock.elapsedTime;
  if (station?.userData.ring && spaceSystem.visible) station.userData.ring.rotation.y += delta * .018;
  for (const effect of animatedWater) {
    if (effect.follow) effect.mesh.position.set(player.x, waterSurfaceLevel, player.z);
    if (effect.surface) {
      const positions = effect.mesh.geometry.attributes.position;
      for (let i = 1; i < positions.count; i++) {
        positions.setZ(i, Math.sin(positions.getX(i) * 4 + time * 1.4 + effect.phase) * .012
          + Math.cos(positions.getY(i) * 5 - time) * .009);
      }
      positions.needsUpdate = true;
    } else if (effect.flow) {
      const positions = effect.mesh.geometry.attributes.position;
      for (let i = 0; i < positions.count; i++) {
        positions.setY(i, effect.baseHeights[i] + Math.sin(time * 2.2 + i * .8 + effect.phase) * .025);
      }
      positions.needsUpdate = true;
    } else {
      const pulse = .72 + (Math.sin(time * 1.1 + effect.phase) + 1) * .24;
      effect.mesh.scale.set(effect.baseScale.x * pulse, effect.baseScale.y * pulse, effect.baseScale.z);
      effect.mesh.material.opacity = .08 + (1 - pulse) * .12;
    }
  }
  for (const island of floatingIslands) {
    island.position.y = island.userData.baseY + Math.sin(time * .32 + island.userData.floatPhase) * .65;
  }
  const gustStrength = terrainWeather ? .055 : .018;
  for (const plant of windPlants) {
    plant.rotation.z = Math.sin(time * (terrainWeather ? 1.8 : .9) + plant.userData.windPhase) * gustStrength;
  }
  if (weatherParticles && terrainWeather) {
    const positions = weatherParticles.geometry.attributes.position;
    const cameraHeight = player.ship ? terrainHeight(player.x, player.z) : player.y;
    weatherParticles.position.set(player.x, cameraHeight, player.z);
    for (let i = 0; i < positions.count; i++) {
      let x = positions.getX(i) + terrainWeather.wind * delta;
      let y = positions.getY(i) - terrainWeather.fall * delta;
      let z = positions.getZ(i) + Math.sin(time * .7 + i) * delta * .7;
      if (y < -10) {
        y = 50 + terrainWeather.random() * 12;
        x = (terrainWeather.random() - .5) * 110;
        z = (terrainWeather.random() - .5) * 110;
      }
      if (x > 56) x -= 112;
      if (z > 56) z -= 112;
      positions.setXYZ(i, x, y, z);
    }
    positions.needsUpdate = true;
  }
  updateCreatures(delta, time);
  for (const resource of resources) {
    if (!resource.userData.collected) {
      resource.userData.crystal.rotation.y += delta * .55;
      resource.position.y = resource.userData.originalY + Math.sin(time * 1.5 + resource.userData.index) * .12;
    }
  }
  const stars = scene.getObjectByName('stars');
  if (stars) {
    stars.rotation.y += delta * .002;
    stars.position.set(player.x, spaceFlight ? player.shipY : 0, player.z);
  }
  if (skyDome) skyDome.position.set(player.x, 0, player.z);
  if (cloudSystem) cloudSystem.position.set(player.x, 0, player.z);
  distantSystem.position.set(player.x, 0, player.z);
  sunlight.position.set(player.x - 58, 61, player.z - 156);
  sunlight.target.position.set(player.x, 0, player.z);
  sunlight.target.updateMatrixWorld();
  for (const moon of skyMoons) {
    const orbit = time * moon.userData.orbitSpeed + moon.userData.orbitPhase;
    moon.position.set(
      Math.cos(orbit) * moon.userData.orbitRadius,
      moon.userData.orbitHeight + Math.sin(orbit * .43) * 8,
      Math.sin(orbit) * moon.userData.orbitRadius
    );
    moon.rotation.y += delta * moon.userData.rotationSpeed;
  }
  meteorSystem.position.set(player.x, player.ship ? player.shipY : 0, player.z);
  updateShootingStars(delta);
  if (toastTimer > 0) {
    toastTimer -= delta;
    if (toastTimer <= 0) ui.toast.classList.remove('show');
  }
  if (playing) updateInteractions();
  renderer.render(scene, camera);
}

async function enterXR() {
  const xr = navigator.xr;
  if (!xr) {
    showToast('WEBXR IS NOT AVAILABLE IN THIS BROWSER');
    return;
  }
  try {
    startAmbience();
    const session = await xr.requestSession('immersive-vr', {
      requiredFeatures: ['local-floor'],
      optionalFeatures: ['bounded-floor', 'hand-tracking', 'dom-overlay'],
      domOverlay: { root: document.querySelector('#xr-overlay-root') }
    });
    await renderer.xr.setSession(session);
    window.gameStarted = true;
    ui.lock.classList.add('hidden');
    ui.pause.classList.add('hidden');
  } catch (error) {
    console.error('Could not start the WebXR session.', error);
    showToast(`VR COULD NOT START · ${error.message || 'CHECK HEADSET PERMISSIONS'}`);
  }
}

createSky();
makeStars();
buildWorld();
updatePlanetCard();
updateDestinationButtons();
updateInventory();
player.y = terrainHeight(player.x, player.z) + 1.72;
camera.position.set(player.x, player.y, player.z);
camera.rotation.order = 'YXZ';
camera.rotation.y = player.yaw;
renderer.domElement.addEventListener('click', () => { if (!window.gameStarted) return; if (!isLocked && !fallbackPlaying) requestLock(); });
document.addEventListener('pointerlockchange', onPointerLockChange);
document.addEventListener('mousemove', onMouseMove);
renderer.xr.addEventListener('sessionstart', () => {
  xrBaseReferenceSpace = renderer.xr.getReferenceSpace();
  xrReferenceOffsetKey = '';
  xrTurnOffset = 0;
  updateXRReferenceSpace();
  window.gameStarted = true;
  ui.lock.classList.add('hidden');
  ui.pause.classList.add('hidden');
  const session = renderer.xr.getSession();
  session?.addEventListener('select', interact);
});
renderer.xr.addEventListener('sessionend', () => {
  xrBaseReferenceSpace = null;
  xrReferenceOffsetKey = '';
  xrTurnOffset = 0;
  xrInput.moveX = 0;
  xrInput.moveY = 0;
  xrInput.turnX = 0;
  xrInput.turnY = 0;
  if (window.gameStarted) ui.pause.classList.remove('hidden');
});
if (navigator.xr) {
  navigator.xr.isSessionSupported('immersive-vr').then((supported) => {
    if (supported) ui.xrButton.classList.add('available');
  }).catch((error) => console.warn('WebXR capability check failed.', error));
}
ui.xrButton.addEventListener('click', enterXR);
renderer.domElement.addEventListener('pointerdown', (event) => {
  if (touchPlaying && event.pointerType === 'touch') {
    touchLookPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  } else if (fallbackPlaying && event.pointerType === 'mouse') {
    fallbackLookPointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
    renderer.domElement.setPointerCapture(event.pointerId);
  }
});
renderer.domElement.addEventListener('pointermove', (event) => {
  if (touchPlaying && event.pointerType === 'touch' && touchLookPointer?.id === event.pointerId) {
    player.yaw -= (event.clientX - touchLookPointer.x) * .004;
    player.pitch = THREE.MathUtils.clamp(player.pitch - (event.clientY - touchLookPointer.y) * .003, -1.15, 1.15);
    touchLookPointer.x = event.clientX;
    touchLookPointer.y = event.clientY;
  } else if (fallbackPlaying && event.pointerType === 'mouse' && fallbackLookPointer?.id === event.pointerId) {
    player.yaw -= (event.clientX - fallbackLookPointer.x) * .004;
    player.pitch = THREE.MathUtils.clamp(player.pitch - (event.clientY - fallbackLookPointer.y) * .003, -1.15, 1.15);
    fallbackLookPointer.x = event.clientX;
    fallbackLookPointer.y = event.clientY;
  }
});
renderer.domElement.addEventListener('pointerup', (event) => {
  if (touchLookPointer?.id === event.pointerId) touchLookPointer = null;
  if (fallbackLookPointer?.id === event.pointerId) fallbackLookPointer = null;
});
renderer.domElement.addEventListener('pointercancel', (event) => {
  if (touchLookPointer?.id === event.pointerId) touchLookPointer = null;
  if (fallbackLookPointer?.id === event.pointerId) fallbackLookPointer = null;
});
document.addEventListener('keydown', (event) => {
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(event.code)) event.preventDefault();
  if (event.code === 'KeyH' && !chartOpen && !inventoryOpen && !event.repeat) toggleCinematicMode();
  if (event.code === 'Escape') {
    if (chartOpen) {
      closeChart();
      return;
    }
    if (inventoryOpen) {
      closeInventory();
      return;
    }
    if (fallbackPlaying || touchPlaying) {
      fallbackPlaying = false;
      touchPlaying = false;
      $('#touch-controls').classList.remove('visible');
      ui.pause.classList.remove('hidden');
      return;
    }
  }
  keys.add(event.code);
  if (event.repeat) return;
  if (event.code === 'KeyE' && (isLocked || fallbackPlaying || touchPlaying)) interact();
  if (event.code === 'KeyF' && !player.ship && !shipInteriorMode && !dockedStation && (isLocked || fallbackPlaying || touchPlaying)) scanCreature();
  if (event.code === 'KeyR' && !player.ship && !shipInteriorMode && !dockedStation && (isLocked || fallbackPlaying || touchPlaying)) useOxygen();
  if (event.code === 'KeyB' && player.ship && (isLocked || fallbackPlaying || touchPlaying)) {
    setShipEngineState(ship, !ship.userData.engineOn);
    showToast(ship.userData.engineOn ? 'MAIN ENGINES ONLINE' : 'MAIN ENGINES OFF');
  }
  if (event.code === 'KeyV' && player.ship && (isLocked || fallbackPlaying || touchPlaying)) {
    ship.userData.flightAssist = !ship.userData.flightAssist;
    showToast(`FLIGHT ASSIST ${ship.userData.flightAssist ? 'ON' : 'OFF'}`);
  }
  if (event.code === 'KeyT' && !player.ship && !shipInteriorMode && !dockedStation && (isLocked || fallbackPlaying || touchPlaying) && !chartOpen && !inventoryOpen) cycleTerrainTool();
  if (event.code === 'KeyG' && (isLocked || fallbackPlaying || touchPlaying) && !chartOpen && !inventoryOpen) {
    if (player.ship) {
      setShipLandingGear(ship, !ship.userData.landingGearDown);
      showToast(`LANDING GEAR ${ship.userData.landingGearDown ? 'DEPLOYED' : 'RETRACTED'}`);
    } else if (!shipInteriorMode && !dockedStation) applyTerrainTool();
  }
  if ((event.code === 'BracketLeft' || event.code === 'BracketRight') && player.ship) {
    ship.userData.throttle = THREE.MathUtils.clamp(ship.userData.throttle + (event.code === 'BracketRight' ? .1 : -.1), 0, 1);
    showToast(`THROTTLE · ${Math.round(ship.userData.throttle * 100)}%`);
  } else if (event.code === 'BracketLeft' && !shipInteriorMode && !dockedStation && (isLocked || fallbackPlaying || touchPlaying) && !chartOpen && !inventoryOpen) resizeTerrainTool(-.5);
  else if (event.code === 'BracketRight' && !shipInteriorMode && !dockedStation && (isLocked || fallbackPlaying || touchPlaying) && !chartOpen && !inventoryOpen) resizeTerrainTool(.5);
  if (event.code === 'KeyI' && (isLocked || fallbackPlaying || touchPlaying)) openInventory();
  if (event.code === 'KeyM' && (isLocked || fallbackPlaying || touchPlaying)) openChart();
  if (event.code === 'KeyC' && player.ship && (isLocked || fallbackPlaying || touchPlaying)) {
    cameraMode = (cameraMode + 1) % 2;
    showToast(cameraMode ? 'COCKPIT VIEW' : 'EXTERIOR VIEW');
  }
});
document.addEventListener('keyup', (event) => keys.delete(event.code));
document.addEventListener('wheel', (event) => {
  if (player.ship && cameraMode === 0) player.zoom = THREE.MathUtils.clamp(player.zoom + event.deltaY * .01, 5, 16);
}, { passive: true });
document.addEventListener('pointerlockerror', (event) => {
  if (!window.gameStarted) return;
  startFallback();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden && isLocked) document.exitPointerLock();
});
window.addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
});
$('#start-button').addEventListener('click', () => {
  window.gameStarted = true;
  startAmbience();
  if (window.matchMedia('(pointer: coarse)').matches) {
    $('#start-note').textContent = 'TOUCH TO MOVE · DRAG TO LOOK · TAP E TO INTERACT';
  }
  requestLock();
});
$('#view-button').addEventListener('click', () => {
  if (!window.gameStarted) {
    window.gameStarted = true;
    requestLock();
  } else if (player.ship && (isLocked || fallbackPlaying || touchPlaying)) {
    cameraMode = (cameraMode + 1) % 2;
    showToast(cameraMode ? 'COCKPIT VIEW' : 'EXTERIOR VIEW');
  } else if (!isLocked && !fallbackPlaying && !touchPlaying) requestLock();
});
$('#resume-button').addEventListener('click', requestLock);
$('#hud-button').addEventListener('click', toggleCinematicMode);
$('#inventory-button').addEventListener('click', openInventory);
$('#touch-inventory').addEventListener('click', openInventory);
$('#inventory-close').addEventListener('click', closeInventory);
$('#craft-oxygen').addEventListener('click', craftOxygen);
$('#use-oxygen').addEventListener('click', useOxygen);
$('#pause-button').addEventListener('click', () => {
  if (!window.gameStarted) return;
  if (isLocked) document.exitPointerLock();
  if (fallbackPlaying) {
    fallbackPlaying = false;
    ui.pause.classList.remove('hidden');
  }
  if (touchPlaying) {
    touchPlaying = false;
    $('#touch-controls').classList.remove('visible');
    ui.pause.classList.remove('hidden');
  }
});
$('#chart-close').addEventListener('click', closeChart);
$('#touch-chart').addEventListener('click', openChart);
$('#touch-interact').addEventListener('click', interact);
$('#touch-camera').addEventListener('click', () => {
  if (!player.ship) return;
  cameraMode = (cameraMode + 1) % 2;
  showToast(cameraMode ? 'COCKPIT VIEW' : 'EXTERIOR VIEW');
});
$('#touch-terrain-tool').addEventListener('click', cycleTerrainTool);
$('#touch-terrain-apply').addEventListener('click', applyTerrainTool);
$('#touch-terrain-smaller').addEventListener('click', () => resizeTerrainTool(-.5));
$('#touch-terrain-larger').addEventListener('click', () => resizeTerrainTool(.5));
$('#upgrade-button').addEventListener('click', buyEngineUpgrade);
ui.workshopUpgrade.addEventListener('click', buyEngineUpgrade);
for (const button of document.querySelectorAll('.touch-pad [data-key], .touch-actions [data-key]')) {
  const code = button.dataset.key;
  button.addEventListener('pointerdown', (event) => {
    event.preventDefault();
    keys.add(code);
    button.setPointerCapture(event.pointerId);
  });
  const release = () => keys.delete(code);
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
}
$('#sound-button').addEventListener('click', (event) => {
  muted = !muted;
  if (ambienceGain && audioContext) ambienceGain.gain.setTargetAtTime(muted ? 0 : .035, audioContext.currentTime, .2);
  else if (!muted && window.gameStarted) startAmbience();
  event.currentTarget.textContent = muted ? '◖×' : '◖))';
  event.currentTarget.title = muted ? 'Turn sound on' : 'Turn sound off';
  showToast(muted ? 'SOUND OFF' : 'SOUND ON');
});
window.addEventListener('blur', () => keys.clear());
renderer.setAnimationLoop(animate);

function openChart() {
  if (!player.ship && !dockedStation) {
    showToast('BOARD YOUR SHIP TO OPEN THE STAR CHART');
    return;
  }
  inventoryOpen = false;
  ui.inventoryOverlay.classList.add('hidden');
  chartOpen = true;
  keys.clear();
  if (isLocked) document.exitPointerLock();
  if (fallbackPlaying) fallbackPlaying = false;
  if (touchPlaying) {
    touchPlaying = false;
    $('#touch-controls').classList.remove('visible');
  }
  updateDestinationButtons();
  ui.chartOverlay.classList.remove('hidden');
  ui.pause.classList.add('hidden');
  ui.reticle.classList.remove('active');
}

function closeChart() {
  chartOpen = false;
  ui.chartOverlay.classList.add('hidden');
  requestLock();
}

function openInventory() {
  if (!window.gameStarted || inventoryOpen) return;
  chartOpen = false;
  inventoryOpen = true;
  keys.clear();
  if (isLocked) document.exitPointerLock();
  if (fallbackPlaying) fallbackPlaying = false;
  if (touchPlaying) {
    touchPlaying = false;
    $('#touch-controls').classList.remove('visible');
  }
  ui.chartOverlay.classList.add('hidden');
  ui.inventoryOverlay.classList.remove('hidden');
  ui.pause.classList.add('hidden');
  renderInventory();
}

function closeInventory() {
  if (!inventoryOpen) return;
  inventoryOpen = false;
  ui.inventoryOverlay.classList.add('hidden');
  requestLock();
}
