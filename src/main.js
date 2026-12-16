import * as THREE from 'three';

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
const neighborOffsets = [
  [0, 0, -1], [1, 0, 0], [-1, 0, 0],
  [0, 1, 0], [0, -1, 0], [0, 0, 1]
];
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
    { name: 'MOUNTAINOUS', scale: 1.65 },
    { name: 'FRACTURED', scale: 1.3 }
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
  const suffix = hash.toString(36).slice(-3).toUpperCase();
  return {
    ...profile,
    id: `world_${x}_${y}_${z}`,
    name: home || originBiome ? profile.prefix : `${profile.prefix} ${suffix}`,
    sub: `${profile.sub} · ${relief.name} TERRAIN`,
    weather: `${temperature < 0 ? '−' : ''}${Math.abs(temperature)}°`,
    weatherType: weatherByBiome[profile.biome][Math.floor(random() * weatherByBiome[profile.biome].length)],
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
let terrainTool = 'MINE';
let terrainWeather = null;
let weatherParticles = null;
const animatedWater = [];
let caveProfileCache = null;
const floatingIslands = [];
const windPlants = [];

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
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, .1, 900);
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.08;
document.querySelector('#game').appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xe4f0ff, 0x526048, 1.5));
const sunlight = new THREE.DirectionalLight(0xffd5a5, 2.8);
sunlight.position.set(-58, 61, -156);
sunlight.castShadow = true;
sunlight.shadow.mapSize.set(1024, 1024);
sunlight.shadow.camera.left = -80;
sunlight.shadow.camera.right = 80;
sunlight.shadow.camera.top = 80;
sunlight.shadow.camera.bottom = -80;
scene.add(sunlight);

const world = new THREE.Group();
scene.add(world);
const distantSystem = new THREE.Group();
scene.add(distantSystem);
const spaceSystem = new THREE.Group();
spaceSystem.visible = false;
scene.add(spaceSystem);
const CHUNK_SIZE = 16;
const VIEW_RADIUS = 5;
const terrainChunks = new Map();
let farTerrain = null;
const creatures = [];
const discoveries = new Set();
const shared = {
  sphere: new THREE.SphereGeometry(1, 16, 12),
  smallSphere: new THREE.SphereGeometry(1, 9, 7),
  box: new THREE.BoxGeometry(1, 1, 1),
  cylinder: new THREE.CylinderGeometry(1, 1, 1, 12),
  ring: new THREE.TorusGeometry(1, .035, 6, 40),
  capsule: new THREE.CapsuleGeometry(.09, .35, 3, 6),
  grassBlade: new THREE.ConeGeometry(.055, 1, 5),
  treeTrunk: new THREE.CylinderGeometry(.13, .25, 1, 7),
  treeCrown: new THREE.SphereGeometry(1, 12, 8)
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
let cameraMode = 0;
let missionComplete = false;
let engineLevel = 1;
let activePaint = 0;
let chartOpen = false;
let inventoryOpen = false;
let touchPlaying = false;
let touchLookPointer = null;
let fallbackLookPointer = null;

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

function valueNoise(x, z, seed = activePlanet.seed) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const sx = fx * fx * (3 - 2 * fx), sz = fz * fz * (3 - 2 * fz);
  const a = hash2(ix, iz, seed), b = hash2(ix + 1, iz, seed);
  const c = hash2(ix, iz + 1, seed), d = hash2(ix + 1, iz + 1, seed);
  const top = THREE.MathUtils.lerp(a, b, sx);
  const bottom = THREE.MathUtils.lerp(c, d, sx);
  return THREE.MathUtils.lerp(top, bottom, sz) * 2 - 1;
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

function terrainHeight(x, z) {
  const broad = fractalNoise(x * .012, z * .012);
  const detail = fractalNoise((x + 431) * .045, (z - 271) * .045);
  const grain = fractalNoise((x - 37) * .13, (z + 59) * .13);
  const ridge = 1 - Math.abs(fractalNoise((x - 91) * .017, (z + 117) * .017));
  const scale = activePlanet.reliefScale;
  let height;
  switch (activePlanet.biome) {
    case 'volcanic':
      height = 17 + broad * 21 * scale + detail * 6 + Math.pow(ridge, 1.7) * 18 * scale + grain * 2;
      height -= Math.max(0, 1 - Math.hypot(x + 54, z - 31) / 18) * 8;
      break;
    case 'glacier':
      height = 23 + broad * 23 * scale + detail * 5 + Math.pow(ridge, 1.4) * 14 * scale + grain;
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
      height = 17 + broad * 17 * scale + detail * 5 + Math.pow(ridge, 1.8) * 13 * scale + grain * 2;
      height -= Math.max(0, 1 - Math.hypot(x + 24, z - 36) / 17) * 13;
      break;
    case 'radioactive':
      height = 20 + broad * 19 * scale + detail * 5 + Math.pow(ridge, 2.2) * 24 * scale + grain * 2;
      break;
    case 'marsh':
      height = 13 + broad * 9 * scale + detail * 3 + Math.sin(x * .02 + broad) * 2 + Math.sin(z * .027) * 1.5;
      height -= Math.max(0, 1 - Math.hypot(x - 31, z - 8) / 22) * 10;
      break;
    case 'barren':
      height = 14 + broad * 22 * scale + detail * 5 + Math.pow(ridge, 1.5) * 17 * scale + grain * 1.5;
      break;
    case 'exotic':
      height = 18 + broad * 16 * scale + detail * 4 + Math.sin(x * .047 + z * .024) * 4 + Math.cos(z * .035) * 3;
      break;
    default:
      height = 20 + broad * 19 * scale + detail * 5 + (ridge - .42) * 13 * scale + grain * 1.5;
  }
  const continental = valueNoise((x + 311) * .006, (z - 173) * .006, activePlanet.seed + 67);
  const highlands = Math.pow(1 - Math.abs(valueNoise((x - 57) * .013, (z + 227) * .013, activePlanet.seed + 91)), 2);
  const foldedRidge = 1 - Math.abs(fractalNoise((x + 303) * .031, (z - 149) * .031));
  height += Math.max(0, continental + .12) * 12 * scale;
  height += Math.pow(Math.max(0, foldedRidge - .48), 2) * 58 * scale;
  height += highlands * 7 * scale;
  const craterX = (hash2(19, 53) - .5) * 112;
  const craterZ = (hash2(83, 11) - .5) * 112;
  const craterDistance = Math.hypot(x - craterX, z - craterZ);
  const craterBowl = Math.max(0, 1 - craterDistance / 14);
  const craterRim = Math.max(0, 1 - Math.abs(craterDistance - 15.5) / 3);
  height += craterRim * 6 * scale - craterBowl * craterBowl * 12 * scale;
  const basin = Math.max(0, 1 - Math.hypot(x + 66, z - 58) / 34);
  height -= basin * basin * 12;
  const cave = getCaveProfile();
  const caveProgress = z - cave.z;
  if (caveProgress > 0 && caveProgress < cave.length) {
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
  if (activePlanet.biome === 'marsh') {
    const wetland = Math.max(0, 1 - Math.hypot(x - 31, z - 8) / 25);
    height -= wetland * wetland * 5;
  }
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
  return THREE.MathUtils.clamp(height, -18, 135);
}

function surfaceColor(height, x, z, side = false) {
  const patch = fractalNoise((x + 213) * .035, (z - 167) * .035) * .5 + .5;
  let color = new THREE.Color(activePlanet.ground).lerp(new THREE.Color(activePlanet.hill), patch * .7);
  const rockLine = activePlanet.biome === 'glacier' ? 39 : activePlanet.biome === 'volcanic' ? 32 : 35;
  if (height > rockLine || side) color.lerp(new THREE.Color(activePlanet.rock), side ? .72 : .5);
  if ((activePlanet.biome === 'glacier' && height > 34) || (activePlanet.biome === 'earthlike' && height > 61)) {
    color.lerp(new THREE.Color(0xe4f0e9), THREE.MathUtils.smoothstep(height, 34, 72) * .72);
  }
  if (activePlanet.biome === 'jelly' || activePlanet.biome === 'exotic' || activePlanet.biome === 'radioactive') color.lerp(new THREE.Color(activePlanet.light), .12 + patch * .22);
  if (activePlanet.biome === 'marsh' && patch < .34) color.lerp(new THREE.Color(activePlanet.waterColor), .28);
  if (activePlanet.biome === 'volcanic' && patch > .76) color.lerp(new THREE.Color(activePlanet.crystal), .3);
  const grain = valueNoise(x * .2, z * .2, activePlanet.seed + 43);
  return color.multiplyScalar(.92 + (grain + 1) * .06);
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
  if (activePlanet.biome === 'gas' || random() > .105) return;
  const x = 2 + random() * (CHUNK_SIZE - 4);
  const z = 2 + random() * (CHUNK_SIZE - 4);
  const wx = cx * CHUNK_SIZE + x;
  const wz = cz * CHUNK_SIZE + z;
  if (Math.hypot(wx, wz + 8) < 15) return;
  const size = 3.2 + random() * 4.8;
  const altitude = terrainHeight(wx, wz) + 32 + random() * 34;
  const island = new THREE.Group();
  island.position.set(x, altitude, z);
  const massGeometry = new THREE.IcosahedronGeometry(size, 1);
  const points = massGeometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const y = points.getY(i);
    const roughness = .88 + hash2(i, Math.floor(size * 10), activePlanet.seed) * .25;
    points.setX(i, points.getX(i) * roughness);
    points.setZ(i, points.getZ(i) * roughness);
    points.setY(i, y * (y > 0 ? .42 : 1.18) * roughness);
  }
  points.needsUpdate = true;
  massGeometry.computeVertexNormals();
  const rock = new THREE.Mesh(massGeometry, new THREE.MeshStandardMaterial({ color: activePlanet.rock, roughness: .9, flatShading: true }));
  rock.castShadow = true;
  rock.receiveShadow = true;
  island.add(rock);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(size * .57, size * .82, .8, 7), new THREE.MeshStandardMaterial({
    color: activePlanet.ground,
    roughness: .96,
    flatShading: true
  }));
  crown.position.y = size * .23;
  island.add(crown);
  for (let i = 0; i < 3; i++) {
    const tuft = new THREE.Mesh(shared.treeCrown, new THREE.MeshStandardMaterial({ color: activePlanet.hill, roughness: .9, flatShading: true }));
    tuft.scale.set(.65 + random() * .5, .45 + random() * .45, .6 + random() * .5);
    tuft.position.set((random() - .5) * size * .8, size * .46, (random() - .5) * size * .8);
    island.add(tuft);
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
  const positions = [], colors = [], indices = [];
  for (let x = 0; x <= CHUNK_SIZE; x++) {
    for (let z = 0; z <= CHUNK_SIZE; z++) {
      const worldX = cx * CHUNK_SIZE + x, worldZ = cz * CHUNK_SIZE + z;
      const height = terrainHeight(worldX, worldZ);
      const color = surfaceColor(height, worldX, worldZ);
      positions.push(x, height, z);
      colors.push(color.r, color.g, color.b);
    }
  }
  for (let x = 0; x < CHUNK_SIZE; x++) {
    for (let z = 0; z < CHUNK_SIZE; z++) {
      const a = x * (CHUNK_SIZE + 1) + z;
      const b = (x + 1) * (CHUNK_SIZE + 1) + z;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, d, b, b, d, c);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const terrain = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .88 }));
  terrain.castShadow = true;
  terrain.receiveShadow = true;
  group.add(terrain);
  makeCaveArch(group, cx, cz);
  decorateChunk(group, cx, cz);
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
  for (let i = 0; i < 3; i++) {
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

function makeWater() {
  const level = terrainHeight(2, -38) + 3;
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
      opacity: .76,
      roughness: .2,
      metalness: .12,
      clearcoat: .8,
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
  const grassDensity = {
    earthlike: 190, volcanic: 78, glacier: 105, sponge: 120, jelly: 112, gas: 0,
    desert: 48, toxic: 155, radioactive: 82, marsh: 205, barren: 12, exotic: 96
  }[activePlanet.biome] || 100;
  const grassCount = grassDensity ? grassDensity + Math.floor(random() * Math.max(8, grassDensity * .24)) : 0;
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
  const count = treeRange[0] + Math.floor(random() * (treeRange[1] - treeRange[0] + 1));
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
    if (activePlanet.biome !== 'earthlike') {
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
  if (random() > .83) makeLandmark(group, cx, cz, random);
  makeFloatingIsland(group, cx, cz, random);
}

function makeCreature(x, z, kind, seed, parent, chunkX, chunkZ) {
  const species = ['Mossback', 'Lantern fox', 'Cloud ray'][kind];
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
                : [0x83a878, 0xd59a70, 0x91c3c0];
  const bodyMat = new THREE.MeshStandardMaterial({ color: colors[kind], roughness: .8, flatShading: true });
  const accentMat = new THREE.MeshStandardMaterial({ color: activePlanet.crystal, emissive: activePlanet.crystal, emissiveIntensity: .28, roughness: .5 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x142127, roughness: .25 });
  const eyeGlow = new THREE.MeshBasicMaterial({ color: 0xc6ffeb });
  const creature = new THREE.Group();
  const body = new THREE.Mesh(shared.sphere, bodyMat);
  body.scale.set(kind === 2 ? .72 : .6, kind === 2 ? .3 : .43, .78);
  body.position.y = .77;
  creature.add(body);
  const head = new THREE.Mesh(shared.sphere, bodyMat);
  head.scale.set(kind === 1 ? .35 : .32, .32, .31);
  head.position.set(.36, 1.03, -.34);
  creature.add(head);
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
        material.map?.dispose();
        material.dispose();
      }
    }
  });
}

let loadedCenterX = null;
let loadedCenterZ = null;
function updateTerrainChunks(force = false) {
  const centerX = Math.floor(player.x / CHUNK_SIZE);
  const centerZ = Math.floor(player.z / CHUNK_SIZE);
  if (!force && centerX === loadedCenterX && centerZ === loadedCenterZ) return;
  loadedCenterX = centerX;
  loadedCenterZ = centerZ;
  for (let cx = centerX - VIEW_RADIUS; cx <= centerX + VIEW_RADIUS; cx++) {
    for (let cz = centerZ - VIEW_RADIUS; cz <= centerZ + VIEW_RADIUS; cz++) {
      const key = `${cx},${cz}`;
      if (!terrainChunks.has(key)) buildVoxelChunk(cx, cz);
    }
  }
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
  updateFarTerrain(centerX * CHUNK_SIZE + CHUNK_SIZE / 2, centerZ * CHUNK_SIZE + CHUNK_SIZE / 2);
}

function updateFarTerrain(centerX, centerZ) {
  if (farTerrain) {
    world.remove(farTerrain);
    farTerrain.geometry.dispose();
  }
  const segments = 60;
  const step = 8;
  const extent = segments * step / 2;
  const hole = VIEW_RADIUS * CHUNK_SIZE + CHUNK_SIZE / 2;
  const positions = [], colors = [], indices = [];
  for (let x = 0; x <= segments; x++) {
    for (let z = 0; z <= segments; z++) {
      const localX = -extent + x * step;
      const localZ = -extent + z * step;
      const height = terrainHeight(centerX + localX, centerZ + localZ);
      const color = surfaceColor(height, centerX + localX, centerZ + localZ);
      positions.push(localX, height, localZ);
      colors.push(color.r, color.g, color.b);
    }
  }
  for (let x = 0; x < segments; x++) {
    for (let z = 0; z < segments; z++) {
      const localX = -extent + (x + .5) * step;
      const localZ = -extent + (z + .5) * step;
      if (Math.abs(localX) < hole && Math.abs(localZ) < hole) continue;
      const a = x * (segments + 1) + z;
      const b = (x + 1) * (segments + 1) + z;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, d, b, b, d, c);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  farTerrain = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .92 }));
  farTerrain.receiveShadow = true;
  farTerrain.position.set(centerX, 0, centerZ);
  world.add(farTerrain);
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
    if (Math.abs(cx - centerX) <= VIEW_RADIUS && Math.abs(cz - centerZ) <= VIEW_RADIUS) buildVoxelChunk(cx, cz);
  }
  const centerX = Math.floor(player.x / CHUNK_SIZE) * CHUNK_SIZE + CHUNK_SIZE / 2;
  const centerZ = Math.floor(player.z / CHUNK_SIZE) * CHUNK_SIZE + CHUNK_SIZE / 2;
  updateFarTerrain(centerX, centerZ);
}

function cycleTerrainTool() {
  const tools = ['MINE', 'CREATE', 'FLATTEN', 'RESTORE'];
  terrainTool = tools[(tools.indexOf(terrainTool) + 1) % tools.length];
  showToast(`TERRAIN TOOL · ${terrainTool} · G TO APPLY`);
}

function applyTerrainTool() {
  if (player.ship || spaceFlight) {
    showToast('LAND ON A PLANET TO USE THE TERRAIN TOOL');
    return;
  }
  const distance = 4.8;
  const x = player.x - Math.sin(player.yaw) * distance;
  const z = player.z - Math.cos(player.yaw) * distance;
  const radius = terrainTool === 'FLATTEN' || terrainTool === 'RESTORE' ? 6 : 4.5;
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
  const finish = paintJobs[activePaint];
  const bodyMat = new THREE.MeshStandardMaterial({ color: finish.color, metalness: .55, roughness: .3 });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x536874,
    metalness: .35,
    roughness: .36,
    emissive: 0x1b2a34,
    emissiveIntensity: .35
  });
  const accentMat = new THREE.MeshStandardMaterial({ color: finish.accent, metalness: .32, roughness: .38, emissive: finish.accent, emissiveIntensity: .08 });
  const glassMat = new THREE.MeshStandardMaterial({ color: 0x8ad9d0, emissive: 0x287a73, emissiveIntensity: .45, metalness: .45, roughness: .12 });
  ship = new THREE.Group();
  const hull = new THREE.Mesh(new THREE.CapsuleGeometry(.74, 3.15, 5, 10), bodyMat);
  hull.rotation.x = Math.PI / 2;
  hull.scale.set(.85, .82, 1);
  hull.castShadow = true;
  ship.add(hull);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(.68, 1.7, 10), bodyMat);
  nose.rotation.x = -Math.PI / 2;
  nose.position.z = -2.22;
  nose.castShadow = true;
  ship.add(nose);
  const cockpit = new THREE.Mesh(new THREE.SphereGeometry(.55, 16, 12, 0, Math.PI * 2, 0, Math.PI * .52), glassMat);
  cockpit.position.set(0, .39, -.54);
  cockpit.rotation.x = -.35;
  cockpit.scale.set(.83, .72, 1);
  ship.add(cockpit);
  for (const side of [-1, 1]) {
    const wing = new THREE.Mesh(new THREE.BoxGeometry(2.2, .12, 1.03), darkMat);
    wing.position.set(side * 1.15, -.17, .47);
    wing.rotation.y = side * -.13;
    wing.castShadow = true;
    ship.add(wing);
    const wingMark = new THREE.Mesh(shared.box, accentMat);
    wingMark.position.set(side * 1.13, -.09, .12);
    wingMark.scale.set(.74, .035, .12);
    ship.add(wingMark);
    const engine = new THREE.Mesh(new THREE.CylinderGeometry(.2, .29, .72, 12), darkMat);
    engine.rotation.x = Math.PI / 2;
    engine.position.set(side * .48, -.12, 2);
    ship.add(engine);
    const engineLip = new THREE.Mesh(new THREE.TorusGeometry(.23, .055, 8, 16), accentMat);
    engineLip.position.set(side * .48, -.12, 2.37);
    ship.add(engineLip);
    const glow = new THREE.PointLight(0x9cefe3, 1.2, 5);
    glow.position.set(side * .48, -.12, 2.37);
    ship.add(glow);
  }
  const stripe = new THREE.Mesh(new THREE.BoxGeometry(1.05, .025, 2.8), accentMat);
  stripe.position.y = .65;
  ship.add(stripe);
  const dorsal = new THREE.Mesh(new THREE.ConeGeometry(.15, .55, 6), darkMat);
  dorsal.position.set(0, .96, .7);
  dorsal.rotation.x = -.3;
  ship.add(dorsal);
  for (const side of [-1, 1]) {
    const gear = new THREE.Mesh(shared.capsule, darkMat);
    gear.position.set(side * 1.25, -.53, .78);
    gear.scale.set(.7, 1.1, .7);
    gear.rotation.z = side * -.55;
    ship.add(gear);
    const nav = new THREE.Mesh(shared.sphere, new THREE.MeshBasicMaterial({ color: side < 0 ? 0xff756d : 0x86f0cd }));
    nav.scale.setScalar(.095);
    nav.position.set(side * 2.1, -.1, .7);
    ship.add(nav);
  }
  ship.userData.bodyMat = bodyMat;
  ship.userData.accentMat = accentMat;
  ship.scale.setScalar(.82);
  ship.position.set(0, terrainHeight(0, -8) + 1.32, -8);
  ship.rotation.y = 0;
  world.add(ship);
  shipLight = new THREE.PointLight(0x9cf2df, 0, 8);
  shipLight.position.set(0, -.75, 0);
  ship.add(shipLight);
  const pad = new THREE.Mesh(new THREE.CylinderGeometry(4.3, 4.3, .22, 48), new THREE.MeshStandardMaterial({ color: 0x343a3b, roughness: .82, metalness: .18 }));
  pad.position.set(0, terrainHeight(0, -8) + .61, -8);
  pad.receiveShadow = true;
  world.add(pad);
  const padRing = new THREE.Mesh(new THREE.TorusGeometry(4, .045, 6, 64), new THREE.MeshBasicMaterial({ color: 0x9cf2df }));
  padRing.rotation.x = Math.PI / 2;
  padRing.position.set(0, terrainHeight(0, -8) + .75, -8);
  world.add(padRing);
  for (let i = 0; i < 4; i++) {
    const lamp = new THREE.Mesh(shared.sphere, new THREE.MeshBasicMaterial({ color: 0xffd18c }));
    lamp.scale.setScalar(.12);
    lamp.position.set(Math.cos(i * Math.PI / 2) * 3.5, terrainHeight(0, -8) + .81, -8 + Math.sin(i * Math.PI / 2) * 3.5);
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

function updateSky() {
  if (!skyDome) return;
  const colors = [];
  const positions = skyDome.geometry.attributes.position;
  const horizon = new THREE.Color(activePlanet.sky);
  const upper = new THREE.Color(activePlanet.skyUpper);
  for (let i = 0; i < positions.count; i++) {
    const height = positions.getY(i) / 500;
    const mix = THREE.MathUtils.smoothstep(height, -.04, .72);
    const color = horizon.clone().lerp(upper, mix);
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
    const veil = context.createRadialGradient(128, 64, 10, 128, 64, 116);
    veil.addColorStop(0, 'rgba(255,255,255,.38)');
    veil.addColorStop(.42, 'rgba(255,255,255,.24)');
    veil.addColorStop(.78, 'rgba(255,255,255,.08)');
    veil.addColorStop(1, 'rgba(255,255,255,0)');
    context.fillStyle = veil;
    context.fillRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < 8; i++) {
      const x = 62 + random() * 132;
      const y = 30 + random() * 68;
      const radius = 12 + random() * 25;
      const puff = context.createRadialGradient(x, y, radius * .08, x, y, radius);
      puff.addColorStop(0, `rgba(255,255,255,${.2 + random() * .18})`);
      puff.addColorStop(.62, 'rgba(255,255,255,.12)');
      puff.addColorStop(1, 'rgba(255,255,255,0)');
      context.fillStyle = puff;
      context.beginPath();
      context.ellipse(x, y, radius * 1.35, radius * .75, random() * .25, 0, Math.PI * 2);
      context.fill();
    }
    const map = new THREE.CanvasTexture(canvas);
    map.colorSpace = THREE.SRGBColorSpace;
    return map;
  })() : null;
  cloudMaterial = new THREE.SpriteMaterial({ map: texture, color: 0xffedd7, transparent: true, opacity: .46, depthWrite: false, fog: false });
  const random = seededRandom(88731 + Math.floor(activePlanet.seed));
  const clusterCount = activePlanet.biome === 'gas' ? 20 : activePlanet.biome === 'desert' ? 10 : 15;
  for (let i = 0; i < clusterCount; i++) {
    const angle = random() * Math.PI * 2;
    const distance = i < 8 ? 8 + random() * 48 : 68 + random() * 190;
    const cluster = new THREE.Group();
    cluster.position.set(
      Math.cos(angle) * distance,
      activePlanet.cloudBase + random() * activePlanet.cloudThickness,
      Math.sin(angle) * distance
    );
    const puffs = 1 + Math.floor(random() * 3);
    for (let puff = 0; puff < puffs; puff++) {
      const cloud = new THREE.Sprite(cloudMaterial);
      cloud.position.set((random() - .5) * 12, (random() - .5) * 6, (random() - .5) * 8);
      const cloudScale = activePlanet.biome === 'gas' ? 1.15 : 1;
      cloud.scale.set((24 + random() * 30) * cloudScale, (10 + random() * 14) * cloudScale, 1);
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
  const color = kind === 'snow' ? 0xe7f7ff
    : /TOXIC|ACID|FALLOUT|ION/.test(type) ? activePlanet.crystal
      : kind === 'rain' ? 0xc4d8df : activePlanet.light;
  weatherParticles = new THREE.Points(geometry, new THREE.PointsMaterial({
    color,
    size: kind === 'snow' ? .38 : kind === 'rain' ? .22 : .62,
    transparent: true,
    opacity: kind === 'mist' ? .28 : .48,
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
  if (ship?.parent === scene) {
    scene.remove(ship);
    disposeTree(ship);
  }
  for (const child of [...world.children]) {
    world.remove(child);
    disposeTree(child);
  }
  farTerrain = null;
  resources = [];
  creatures.length = 0;
  floatingIslands.length = 0;
  windPlants.length = 0;
  animatedWater.length = 0;
  terrainChunks.clear();
  loadedCenterX = null;
  loadedCenterZ = null;
  ship = null;
  shipLight = null;
  terrainWeather = null;
  weatherParticles = null;
}

function buildWorld() {
  clearWorld();
  spaceFlight = false;
  world.visible = true;
  spaceSystem.visible = false;
  skyDome && (skyDome.visible = true);
  cloudSystem && (cloudSystem.visible = true);
  distantSystem.visible = true;
  scene.background.setHex(activePlanet.sky);
  const fogFar = activePlanet.biome === 'desert' ? 285 : activePlanet.biome === 'jelly' ? 205 : 235;
  scene.fog = new THREE.Fog(activePlanet.fog, fogFar * .3, fogFar);
  updateSky();
  createClouds();
  createWeather();
  const stars = scene.getObjectByName('stars');
  if (stars) stars.material.opacity = .2;
  makeShip();
  makeOutpost();
  if (activePlanet.hasWater) makeWater();
  updateTerrainChunks(true);
  makeDistantPlanets();
}

function makePlanetTexture(planet) {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  if (!context) return null;
  const base = `#${planet.color.toString(16).padStart(6, '0')}`;
  context.fillStyle = base;
  context.fillRect(0, 0, canvas.width, canvas.height);
  const random = seededRandom(Math.floor(planet.seed * 10000));
  for (let y = 0; y < canvas.height; y++) {
    const wave = Math.sin(y * .13 + planet.seed) * 13 + Math.sin(y * .047 + planet.seed * 2) * 18;
    const bandStrength = planet.biome === 'gas' ? .24 : .12;
    context.fillStyle = wave > 0
      ? `rgba(255,235,194,${Math.abs(wave) / 110 * bandStrength * 2})`
      : `rgba(22,35,55,${Math.abs(wave) / 100 * bandStrength * 2})`;
    context.fillRect(0, y, canvas.width, planet.biome === 'gas' ? 2 + Math.floor(random() * 4) : 1 + Math.floor(random() * 2));
  }
  const markings = planet.biome === 'volcanic' ? 38 : planet.biome === 'gas' ? 30 : 26;
  for (let i = 0; i < markings; i++) {
    const y = random() * canvas.height;
    context.beginPath();
    const horizontal = planet.biome === 'gas';
    context.ellipse(random() * canvas.width, y, horizontal ? 25 + random() * 90 : 8 + random() * 44, horizontal ? 2 + random() * 8 : 4 + random() * 17, random() * .2, 0, Math.PI * 2);
    const darkMark = random() > .5;
    context.fillStyle = darkMark
      ? `rgba(22,35,55,${.04 + random() * .1})`
      : `rgba(255,240,205,${.04 + random() * .1})`;
    context.fill();
  }
  if (planet.biome === 'volcanic') {
    for (let i = 0; i < 10; i++) {
      context.beginPath();
      context.ellipse(random() * canvas.width, random() * canvas.height, 3 + random() * 9, 2 + random() * 5, 0, 0, Math.PI * 2);
      context.fillStyle = 'rgba(255,125,70,.34)';
      context.fill();
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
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
    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(radius * 1.035, 32, 24),
      new THREE.MeshBasicMaterial({ color: planet.light, transparent: true, opacity: .1, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false })
    );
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
  spaceSystem.visible = true;
}

function makeDistantPlanets() {
  for (const child of [...distantSystem.children]) {
    distantSystem.remove(child);
    if (!Object.values(shared).includes(child.geometry)) child.geometry?.dispose();
    child.material?.map?.dispose();
    child.material?.dispose();
  }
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
    if (planet.biome === 'gas' || seed % 4 === 0) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(planet.biome === 'gas' ? 30 : 19, .16, 8, 96), new THREE.MeshBasicMaterial({ color: planet.light, transparent: true, opacity: .5, side: THREE.DoubleSide }));
      ring.position.copy(orb.position);
      ring.rotation.x = .55;
      distantSystem.add(ring);
    }
  });
}

function updateDestinationButtons() {
  ui.destinationList.innerHTML = '';
  ui.chartDestinationList.innerHTML = '';
  planets.forEach((planet, index) => {
    const makeButton = (isModal) => {
      const button = document.createElement('button');
      button.className = `destination-button${planet.id === activePlanet.id ? ' current' : ''}${isModal ? ' chart-destination' : ''}`;
      button.disabled = planet.id === activePlanet.id || (!player.ship && !isModal);
      button.innerHTML = `<span class="destination-orb" style="--orb-light:#${planet.light.toString(16).padStart(6, '0')};--orb-main:#${planet.color.toString(16).padStart(6, '0')};--orb-dark:#${planet.dark.toString(16).padStart(6, '0')};--orb-glow:#${planet.light.toString(16).padStart(6, '0')}"></span><span class="destination-copy"><strong>${planet.name}</strong><small>${planet.sub}</small></span><small>${planet.id === activePlanet.id ? 'HERE' : isModal ? 'SET COURSE ↗' : 'LAND'}</small>`;
      if (isModal) {
        button.disabled = planet.id === activePlanet.id || !player.ship;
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
  ui.chartFootnote.textContent = player.ship ? 'Choose a destination to set down' : 'Board your ship to travel between worlds';
}

function updatePlanetCard() {
  const { x, y, z } = activePlanet.grid;
  ui.sector.textContent = `SECTOR ${x} · ${y} · ${z}`;
  ui.planetName.textContent = activePlanet.name;
  ui.planetDescription.textContent = activePlanet.sub;
  ui.planetWeather.textContent = `${activePlanet.weather} · ${activePlanet.weatherType.split(' ')[0]}`;
  ui.planetWeather.title = `${activePlanet.weatherType} · ${activePlanet.weather}`;
  ui.planetVisual.style.setProperty('--planet-light', `#${activePlanet.light.toString(16).padStart(6, '0')}`);
  ui.planetVisual.style.setProperty('--planet-main', `#${activePlanet.color.toString(16).padStart(6, '0')}`);
  ui.planetVisual.style.setProperty('--planet-dark', `#${activePlanet.dark.toString(16).padStart(6, '0')}`);
  ui.planetVisual.style.setProperty('--planet-glow', `#${activePlanet.color.toString(16).padStart(6, '0')}`);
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
  if (engineLevel >= 3 || inventory.crystal < 3 || inventory.alloy < 2 || player.ship) return;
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
  player.shipY = terrainHeight(0, -8) + 1.32;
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
  if (player.ship) {
    if (spaceFlight) return null;
    const d = Math.hypot(player.x - ship.position.x, player.z - ship.position.z);
    if (d < 7 && player.shipY <= terrainHeight(player.x, player.z) + 3.6) {
      closest = { type: 'ship', distance: d, text: 'LAND & LEAVE SHIP' };
      distance = d;
    }
    return closest;
  }
  const shipDistance = Math.hypot(player.x - ship.position.x, player.z - ship.position.z);
  if (shipDistance < 5.3) {
    closest = { type: 'ship', distance: shipDistance, text: 'BOARD SHIP' };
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
  if (missionComplete && Math.hypot(player.x - ship.position.x, player.z - ship.position.z) < 5.3) {
    closest = { type: 'ship', distance: shipDistance, text: 'BOARD SHIP · SET A COURSE' };
  }
  return closest;
}

function enterSpaceFlight() {
  if (spaceFlight) return;
  spaceFlight = true;
  spaceVelocity.set(0, 0, 0);
  if (ship?.parent === world) {
    world.remove(ship);
    scene.add(ship);
  }
  world.visible = false;
  if (skyDome) skyDome.visible = false;
  if (cloudSystem) cloudSystem.visible = false;
  distantSystem.visible = false;
  scene.background.setHex(0x050a16);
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
  const target = currentTarget();
  if (!target) return;
  if (target.type === 'ship') {
    if (player.ship) {
      player.ship = false;
      player.x = ship.position.x + Math.sin(player.yaw) * 2;
      player.z = ship.position.z + Math.cos(player.yaw) * 2;
      player.y = terrainHeight(player.x, player.z) + 1.72;
      showToast('SHIP SECURED · HAPPY EXPLORING');
    } else {
      player.ship = true;
      player.x = ship.position.x;
      player.z = ship.position.z;
      player.shipY = Math.max(ship.position.y, terrainHeight(player.x, player.z) + 1.32);
      showToast('PIONEER ONLINE · FLIGHT SYSTEMS READY');
    }
    updateDestinationButtons();
    updateInventory();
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

function updatePlayer(delta) {
  const forward = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
  const side = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
  const moving = forward !== 0 || side !== 0;
  const boost = keys.has('ShiftLeft') || keys.has('ShiftRight');
  const sin = Math.sin(player.yaw), cos = Math.cos(player.yaw);
  if (player.ship) {
    if (spaceFlight) {
      const direction = new THREE.Vector3(-sin * Math.cos(player.pitch), Math.sin(player.pitch), -cos * Math.cos(player.pitch));
      const right = new THREE.Vector3(cos, 0, -sin);
      const vertical = (keys.has('Space') ? 1 : 0) - (keys.has('ControlLeft') || keys.has('ControlRight') ? 1 : 0);
      const acceleration = boost ? 42 : 16;
      spaceVelocity.addScaledVector(direction, forward * acceleration * delta);
      spaceVelocity.addScaledVector(right, side * acceleration * .65 * delta);
      spaceVelocity.y += vertical * acceleration * .65 * delta;
      spaceVelocity.multiplyScalar(Math.exp(-.38 * delta));
      spaceVelocity.clampLength(0, boost ? 96 : 52);
      player.x += spaceVelocity.x * delta;
      player.shipY += spaceVelocity.y * delta;
      player.z += spaceVelocity.z * delta;
      ship.position.set(player.x, player.shipY, player.z);
      for (const planet of planets) {
        if (planet.id === activePlanet.id) continue;
        if (ship.position.distanceTo(spacePlanetPositions[planet.id]) < 190) {
          beginAtmosphericEntry(planet);
          return;
        }
      }
      const targetPlanet = findSpaceTarget();
      const guidance = targetPlanet
        ? `FLY TOWARD ${targetPlanet.planet.name} · ${Math.round(targetPlanet.distance)} KM`
        : 'TURN TOWARD A PLANET · THRUST TO LAND';
      if (ui.missionHint.textContent !== guidance) ui.missionHint.textContent = guidance;
    } else {
      const speed = player.speed * (boost ? 1.9 : 1);
      player.x += (-sin * forward + cos * side) * speed * delta;
      player.z += (-cos * forward - sin * side) * speed * delta;
      if (keys.has('Space')) player.shipY += 13 * delta;
      if (keys.has('ControlLeft') || keys.has('ControlRight')) player.shipY -= 13 * delta;
      const groundHeight = terrainHeight(player.x, player.z);
      player.shipY = Math.max(groundHeight + 1.2, Math.min(groundHeight + 96, player.shipY));
      ship.position.set(player.x, player.shipY, player.z);
      if (player.shipY - groundHeight >= 88) enterSpaceFlight();
    }
    ship.rotation.y = player.yaw;
    ship.rotation.x = spaceFlight ? player.pitch : THREE.MathUtils.lerp(ship.rotation.x, side * -.13, .08);
    ship.rotation.z = THREE.MathUtils.lerp(ship.rotation.z, forward * -.07, .08);
    shipLight.intensity = spaceFlight || player.shipY > terrainHeight(player.x, player.z) + 1.4 ? .8 : 0;
    ui.shipHud.classList.add('visible');
    ui.mode.textContent = spaceFlight ? 'INTERPLANETARY FLIGHT' : cameraMode === 1 ? 'SHIP · COCKPIT' : 'SHIP · EXTERIOR';
    const altitude = spaceFlight ? Math.round(spaceVelocity.length()) : Math.round(player.shipY - terrainHeight(player.x, player.z));
    ui.altitudeLabel.textContent = spaceFlight ? 'VELOCITY' : 'ALTITUDE';
    ui.altitude.innerHTML = spaceFlight ? `${altitude} <small>KM/S</small>` : `${String(altitude).padStart(2, '0')} <small>M</small>`;
    ui.altitudeFill.style.width = `${Math.max(4, Math.min(100, altitude / 96 * 100))}%`;
    ui.viewText.textContent = cameraMode === 1 ? 'COCKPIT VIEW' : 'FOLLOW CAM';
    const target = new THREE.Vector3(player.x, player.shipY + .6, player.z);
    if (cameraMode === 0) {
      const offset = new THREE.Vector3(Math.sin(player.yaw) * player.zoom, 3.4, Math.cos(player.yaw) * player.zoom);
      camera.position.lerp(target.clone().add(offset), 1 - Math.exp(-5 * delta));
      camera.lookAt(target.x, target.y, target.z);
    } else {
      camera.position.lerp(target.clone().add(new THREE.Vector3(0, .25, 0)), 1 - Math.exp(-8 * delta));
      camera.rotation.order = 'YXZ';
      camera.rotation.y = player.yaw;
      camera.rotation.x = player.pitch * .75;
    }
    ui.controlHint.innerHTML = spaceFlight
      ? '<span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span>THRUST</span><i></i><span class="keycap">SHIFT</span><span>BOOST</span><i></i><span class="keycap">SPACE</span><span>RISE</span><i></i><span class="keycap">CTRL</span><span>FALL</span>'
      : '<span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span>FLY</span><i></i><span class="keycap">SPACE</span><span>ASCEND</span><i></i><span class="keycap">CTRL</span><span>LAND</span><i></i><span class="keycap">M</span><span>CHART</span>';
  } else {
    const speed = boost ? 15 : 7.5;
    player.x += (-sin * forward + cos * side) * speed * delta;
    player.z += (-cos * forward - sin * side) * speed * delta;
    player.y = terrainHeight(player.x, player.z) + 1.72 + (moving ? Math.abs(Math.sin(performance.now() * .012)) * .055 : 0);
    camera.position.set(player.x, player.y, player.z);
    camera.rotation.order = 'YXZ';
    camera.rotation.y = player.yaw;
    camera.rotation.x = player.pitch;
    ui.shipHud.classList.remove('visible');
    ui.mode.textContent = 'ON FOOT';
    ui.viewText.textContent = 'CLICK TO EXPLORE';
    ui.controlHint.innerHTML = '<span class="keycap">W</span><span class="keycap">A</span><span class="keycap">S</span><span class="keycap">D</span><span>MOVE</span><i></i><span class="keycap">E</span><span>USE</span><i></i><span class="keycap">F</span><span>SCAN</span><i></i><span class="keycap">T</span><span>TOOL</span><i></i><span class="keycap">G</span><span>SCULPT</span>';
  }
  if (!spaceFlight) updateTerrainChunks();
  const coordinate = value => value < 0 ? `-${String(Math.abs(value)).padStart(2, '0')}` : String(value).padStart(3, '0');
  ui.coordinates.textContent = `X ${coordinate(Math.round(player.x))} · Z ${coordinate(Math.round(player.z))}`;
  if (!player.ship) ui.altitudeFoot.textContent = `ALT ${String(Math.max(1, Math.round(player.y - terrainHeight(player.x, player.z)))).padStart(2, '0')}M`;
}

function updateInteractions() {
  if (spaceFlight) {
    const target = findSpaceTarget();
    const approaching = target && target.distance < 180;
    ui.prompt.classList.toggle('visible', Boolean(approaching));
    ui.promptKey.textContent = 'AUTO';
    ui.promptText.textContent = approaching ? `ATMOSPHERIC ENTRY · ${target.planet.name}` : '';
    ui.reticle.classList.toggle('target', Boolean(approaching));
    return;
  }
  const target = currentTarget();
  const nearbyCreature = !target && !player.ship ? findNearbyCreature(11) : null;
  const showPrompt = Boolean(target || nearbyCreature) && (isLocked || fallbackPlaying || touchPlaying);
  ui.prompt.classList.toggle('visible', showPrompt);
  ui.reticle.classList.toggle('target', target?.type === 'resource');
  ui.promptKey.textContent = target ? 'E' : 'F';
  if (target) ui.promptText.textContent = target.text;
  else if (nearbyCreature) ui.promptText.textContent = `SCAN ${nearbyCreature.creature.userData.species.toUpperCase()}`;
  if (!player.ship && !missionComplete) {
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
  const shipDistance = ship ? Math.hypot(player.x - ship.position.x, player.z - ship.position.z) : Infinity;
  if (player.ship || shipDistance < 10) {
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
    const drain = climateDrain * stormDrain;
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
      ship.position.set(0, terrainHeight(0, -8) + 1.32, -8);
      player.shipY = ship.position.y;
    }
    showToast('SUIT SAFETY RECALL · BACK AT THE LANDING PAD');
  }
  updateVitals();
}

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), .05);
  const playing = isLocked || fallbackPlaying || touchPlaying;
  if (playing) {
    updatePlayer(delta);
    updateSurvival(delta);
  }
  const time = clock.elapsedTime;
  for (const effect of animatedWater) {
    if (effect.surface) {
      const positions = effect.mesh.geometry.attributes.position;
      for (let i = 1; i < positions.count; i++) {
        positions.setZ(i, Math.sin(positions.getX(i) * 4 + time * 1.4 + effect.phase) * .012
          + Math.cos(positions.getY(i) * 5 - time) * .009);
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
  if (toastTimer > 0) {
    toastTimer -= delta;
    if (toastTimer <= 0) ui.toast.classList.remove('show');
  }
  if (playing) updateInteractions();
  renderer.render(scene, camera);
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
  if (event.code === 'KeyF' && (isLocked || fallbackPlaying || touchPlaying)) scanCreature();
  if (event.code === 'KeyR' && (isLocked || fallbackPlaying || touchPlaying)) useOxygen();
  if (event.code === 'KeyT' && (isLocked || fallbackPlaying || touchPlaying) && !chartOpen && !inventoryOpen) cycleTerrainTool();
  if (event.code === 'KeyG' && (isLocked || fallbackPlaying || touchPlaying) && !chartOpen && !inventoryOpen) applyTerrainTool();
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
animate();

function openChart() {
  if (!player.ship) {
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
