const SHIP_SCALE = 3.5;

function box(THREE, geometry, material, parent, x, y, z, width, height, depth) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.scale.set(width, height, depth);
  parent.add(mesh);
  return mesh;
}

function makeScreen(THREE, parent, x, y, z, label, tint = '#70e9d4') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 320;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D context is required for ship displays.');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const material = new THREE.MeshBasicMaterial({ map: texture, toneMapped: false });
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.05, .64), material);
  screen.position.set(x, y, z);
  parent.add(screen);
  const display = { canvas, context, texture, label, tint };
  drawScreen(display, { speed: 0, heading: 0, power: 100, hull: 100, target: 'VERDANT' });
  return display;
}

function drawScreen(display, values) {
  const { context: ctx, canvas, label, tint } = display;
  ctx.fillStyle = '#08131c';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = '#183744';
  ctx.lineWidth = 2;
  for (let x = 26; x < canvas.width; x += 38) {
    ctx.beginPath(); ctx.moveTo(x, 38); ctx.lineTo(x, 290); ctx.stroke();
  }
  for (let y = 44; y < canvas.height; y += 38) {
    ctx.beginPath(); ctx.moveTo(20, y); ctx.lineTo(492, y); ctx.stroke();
  }
  ctx.fillStyle = tint;
  ctx.font = '600 27px monospace';
  ctx.fillText(label, 27, 34);
  ctx.font = '22px monospace';
  ctx.fillStyle = '#d1f6ed';
  ctx.fillText(`SPD  ${String(Math.round(values.speed)).padStart(3, '0')}`, 30, 86);
  ctx.fillText(`HDG  ${String(Math.round(values.heading)).padStart(3, '0')}°`, 30, 123);
  ctx.fillText(`PWR  ${Math.round(values.power)}%`, 30, 160);
  ctx.fillText(`HULL ${Math.round(values.hull)}%`, 30, 197);
  ctx.fillText(String(values.target).slice(0, 24), 30, 256);
  ctx.strokeStyle = tint;
  ctx.lineWidth = 5;
  ctx.strokeRect(25, 222, Math.max(12, values.power / 100 * 438), 12);
  display.texture.needsUpdate = true;
}

export function updateShipDisplays(ship, values) {
  for (const display of ship.userData.displays || []) drawScreen(display, values);
}

function makeShipInterior(THREE, ship) {
  const interior = new THREE.Group();
  interior.scale.setScalar(1 / SHIP_SCALE);
  interior.position.y = 0;
  interior.visible = false;
  ship.add(interior);
  ship.userData.interior = interior;
  ship.userData.interiorFloor = -2.8;
  ship.userData.interiorObstacles = [];
  const addObstacle = (x, z, width, depth) => {
    ship.userData.interiorObstacles.push({
      minX: x - width / 2, maxX: x + width / 2,
      minZ: z - depth / 2, maxZ: z + depth / 2
    });
  };
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const hull = new THREE.MeshStandardMaterial({ color: 0x35434b, metalness: .48, roughness: .58 });
  const floor = new THREE.MeshStandardMaterial({ color: 0x26343c, metalness: .42, roughness: .62 });
  const trim = new THREE.MeshStandardMaterial({ color: 0x70858a, metalness: .64, roughness: .38 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x101a22, metalness: .35, roughness: .52 });
  const cyan = new THREE.MeshStandardMaterial({ color: 0x76e7d4, emissive: 0x328c7f, emissiveIntensity: .65 });
  const amber = new THREE.MeshStandardMaterial({ color: 0xffc477, emissive: 0x9b5828, emissiveIntensity: .45 });
  const white = new THREE.MeshStandardMaterial({ color: 0xc1d4d7, metalness: .2, roughness: .72 });
  const place = (material, x, y, z, w, h, d) => box(THREE, geometry, material, interior, x, y, z, w, h, d);
  const floorAt = (x, z, w, d) => place(floor, x, -2.82, z, w, .22, d);
  const makeSign = (label, x, z, color = '#91f0dc') => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 128;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D context is required for ship signage.');
    context.fillStyle = '#08151d';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.fillStyle = color;
    context.font = '600 42px monospace';
    context.fillText(label.toUpperCase(), 22, 79);
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .55), new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
    sign.position.set(x, -.1, z);
    sign.rotation.y = Math.PI;
    interior.add(sign);
  };
  const lightMaterial = new THREE.MeshBasicMaterial({ color: 0x9df3e1 });
  const labelRooms = [
    { name: 'FLIGHT DECK', x: 0, z: -11.9, color: '#78e8d6' },
    { name: 'SCIENCE LAB', x: -3.6, z: -5.7, color: '#91d7ff' },
    { name: 'MEDICAL', x: 3.6, z: -5.7, color: '#e6f4f1' },
    { name: 'CREW BERTHS', x: -3.6, z: -.5, color: '#ffd096' },
    { name: 'MESS & LOUNGE', x: 3.6, z: -.5, color: '#ffd096' },
    { name: 'GALLEY', x: -3.6, z: 4.8, color: '#ffd096' },
    { name: 'CARGO BAY', x: 3.6, z: 4.8, color: '#ffc477' },
    { name: 'ENGINEERING', x: 0, z: 8.4, color: '#ff9d79' },
    { name: 'AIRLOCK', x: 0, z: 11.6, color: '#ffba6b' }
  ];

  floorAt(0, -.2, 3.7, 23);
  floorAt(0, -10.3, 9.6, 5.2);
  floorAt(-3.7, -5.6, 3.5, 4.4);
  floorAt(3.7, -5.6, 3.5, 4.4);
  floorAt(-3.7, -.5, 3.5, 4.4);
  floorAt(3.7, -.5, 3.5, 4.4);
  floorAt(-3.7, 4.7, 3.5, 4.4);
  floorAt(3.7, 4.7, 3.5, 4.4);
  floorAt(0, 8.5, 7.4, 4.7);
  floorAt(0, 11.7, 5, 3.1);

  for (const side of [-1, 1]) {
    for (const z of [-8, -3, 2, 7]) {
      place(trim, side * 1.92, -.05, z, .16, 3.3, .18);
      place(dark, side * 2.04, -.05, z, .08, 2.7, .07);
    }
    place(hull, side * 5.45, -.25, -.2, .32, 3.2, 22.8);
    for (const z of [-9, -5, -1, 3, 7, 10.8]) {
      place(trim, side * 1.74, -.14, z, .12, 3.15, .12);
    }
  }
  place(hull, 0, -.25, -13.1, 10.7, 3.2, .35);
  place(hull, 0, -.25, 13.2, 5.5, 3.2, .35);
  place(dark, 0, -1.25, -12.88, 4.7, 1.05, .06);
  place(dark, 0, -1.25, 13.0, 2.5, 1.05, .06);
  place(amber, 0, .8, 12.9, .18, .18, .06);
  place(cyan, 0, .8, -12.78, .18, .18, .06);
  for (let z = -10; z <= 10; z += 2.5) {
    place(lightMaterial, 0, 1.45, z, 2.2, .07, .16);
    place(trim, 0, 1.25, z, 1.25, .055, .09);
  }

  const cabinFurniture = (x, z, warm = false) => {
    place(trim, x, -1.65, z, 2.4, .14, .75);
    place(dark, x, -1.2, z, 2.15, .76, .58);
    place(white, x, -.78, z - .35, 1.7, .1, .2);
    place(warm ? amber : cyan, x, -.42, z - .33, .85, .3, .035);
    addObstacle(x, z, 2.4, .75);
  };
  cabinFurniture(-3.7, -.7, true);
  cabinFurniture(-3.7, 4.8, true);
  cabinFurniture(3.7, -.7, true);
  for (const x of [-4.6, -3.4, 3.4, 4.6]) {
    place(white, x, -1.63, -5.1, .8, .15, 2.3);
    place(cyan, x, -.65, -5.1, .56, .48, .1);
    place(dark, x, -2.15, -.5, 1.15, 1.1, .62);
    addObstacle(x, -5.1, .8, 2.3);
    addObstacle(x, -.5, 1.15, .62);
  }
  for (const x of [-4.4, 4.4]) {
    place(dark, x, -1.65, 4.7, 1.25, 1.5, 1.6);
    place(amber, x, -.84, 4.7, .72, .08, 1.2);
    addObstacle(x, 4.7, 1.25, 1.6);
  }
  for (let i = 0; i < 6; i++) {
    const x = -2.2 + i * .88;
    place(dark, x, -2.15, 8.4, .72, 1.2, 1.2);
    place(cyan, x, -1.52, 8.4, .5, .08, .68);
    addObstacle(x, 8.4, .72, 1.2);
  }
  for (const z of [-9.5, -4.5, .5, 5.5, 9.8]) {
    place(trim, 0, 1.48, z, 3.4, .1, .18);
    place(amber, 0, 1.25, z, .12, .14, .1);
  }
  for (const room of labelRooms) makeSign(room.name, room.x, room.z, room.color);

  const engineeringCore = new THREE.Group();
  engineeringCore.position.set(0, -1.4, 8.55);
  const reactor = new THREE.Mesh(new THREE.CylinderGeometry(.76, .94, 2.1, 12), dark);
  engineeringCore.add(reactor);
  const reactorRing = new THREE.Mesh(new THREE.TorusGeometry(1.05, .1, 8, 28), cyan);
  reactorRing.rotation.x = Math.PI / 2;
  reactorRing.position.y = -.25;
  engineeringCore.add(reactorRing);
  const reactorLight = new THREE.PointLight(0x67e9d3, 1.6, 8);
  reactorLight.position.y = 1.15;
  engineeringCore.add(reactorLight);
  interior.add(engineeringCore);
  ship.userData.reactor = reactorRing;
  ship.userData.reactorLight = reactorLight;

  for (let i = 0; i < 10; i++) {
    const cable = new THREE.Mesh(new THREE.CylinderGeometry(.035, .035, 8, 6), i % 2 ? trim : cyan);
    cable.position.set(-1.45 + i * .32, 1.22, 0);
    cable.rotation.z = Math.PI / 2;
    interior.add(cable);
  }
  for (const z of [-10.2, -6.2, -1, 4.2, 9.1]) {
    const lamp = new THREE.PointLight(0x9cefe3, 1.1, 9);
    lamp.position.set(0, 1.2, z);
    interior.add(lamp);
  }
  ship.userData.roomLabels = labelRooms.map(({ name, x, z }) => ({ name, x, z }));
}

export function createShip(THREE, shared, finish) {
  const hullMaterial = new THREE.MeshStandardMaterial({ color: finish.color, metalness: .62, roughness: .34 });
  const composite = new THREE.MeshStandardMaterial({ color: 0x263740, metalness: .54, roughness: .46 });
  const trim = new THREE.MeshStandardMaterial({ color: finish.accent, metalness: .45, roughness: .36, emissive: finish.accent, emissiveIntensity: .12 });
  const exhaustMaterial = new THREE.MeshStandardMaterial({
    color: 0x8fffea, emissive: 0x20d2b4, emissiveIntensity: 1.6,
    transparent: true, opacity: .8, metalness: .15, roughness: .18
  });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x8ad9d0, emissive: 0x287a73, emissiveIntensity: .28, metalness: .36,
    roughness: .1, transparent: true, opacity: .17, side: THREE.DoubleSide, depthWrite: false
  });
  const ship = new THREE.Group();
  ship.scale.setScalar(SHIP_SCALE);
  ship.userData.exteriorParts = [];
  ship.userData.displays = [];
  ship.userData.engineOn = true;
  ship.userData.flightAssist = true;
  ship.userData.landingGearDown = true;
  ship.userData.power = 100;
  ship.userData.hullIntegrity = 100;
  ship.userData.throttle = .55;

  const exterior = (mesh) => {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    ship.add(mesh);
    ship.userData.exteriorParts.push(mesh);
    return mesh;
  };
  const mainHull = exterior(new THREE.Mesh(new THREE.CapsuleGeometry(.74, 3.15, 6, 14), hullMaterial));
  mainHull.rotation.x = Math.PI / 2;
  mainHull.scale.set(2.4, 1.2, 1);
  const nose = exterior(new THREE.Mesh(new THREE.ConeGeometry(.68, 1.7, 12), hullMaterial));
  nose.rotation.x = -Math.PI / 2;
  nose.position.z = -2.22;
  nose.scale.set(2.2, 1.15, 1);
  ship.userData.cockpitOccluders = [mainHull, nose];

  const cockpit = new THREE.Group();
  cockpit.position.z = -2.5;
  cockpit.scale.setScalar(1 / SHIP_SCALE);
  ship.add(cockpit);
  const canopy = new THREE.Mesh(new THREE.SphereGeometry(1.14, 24, 16, 0, Math.PI * 2, 0, Math.PI * .58), glass);
  canopy.position.set(0, .36, -.54);
  canopy.rotation.x = -.35;
  canopy.scale.set(1.1, .8, 1.35);
  cockpit.add(canopy);
  const dashMaterial = new THREE.MeshStandardMaterial({ color: 0x17232a, metalness: .55, roughness: .42 });
  const dashboard = new THREE.Mesh(new THREE.BoxGeometry(3, .32, .62), dashMaterial);
  dashboard.position.set(0, -.72, -1.16);
  cockpit.add(dashboard);
  ship.userData.displays.push(makeScreen(THREE, cockpit, -1.04, -.27, -1.78, 'NAV / RADAR', '#82d9ff'));
  ship.userData.displays.push(makeScreen(THREE, cockpit, 0, -.2, -1.86, 'FLIGHT SYSTEMS'));
  ship.userData.displays.push(makeScreen(THREE, cockpit, 1.04, -.27, -1.78, 'SHIP STATUS', '#ffc477'));
  const physicalControls = new THREE.Group();
  const joystick = new THREE.Mesh(new THREE.CylinderGeometry(.045, .075, .56, 10), trim);
  joystick.position.set(.9, -.1, -.62);
  joystick.rotation.z = -.16;
  physicalControls.add(joystick);
  const grip = new THREE.Mesh(new THREE.BoxGeometry(.2, .13, .17), composite);
  grip.position.set(.9, .16, -.62);
  physicalControls.add(grip);
  const throttle = new THREE.Mesh(new THREE.BoxGeometry(.26, .42, .62), composite);
  throttle.position.set(-1.42, -.14, -.45);
  physicalControls.add(throttle);
  for (let i = 0; i < 6; i++) {
    const button = new THREE.Mesh(new THREE.SphereGeometry(.055, 8, 6), i % 2 ? exhaustMaterial : trim);
    button.position.set(-.7 + i * .28, -.28, -.48);
    physicalControls.add(button);
  }
  const seatBack = new THREE.Mesh(new THREE.BoxGeometry(1.05, 1.35, .28), composite);
  seatBack.position.set(0, -.05, 1.92);
  cockpit.add(seatBack);
  const seatBase = new THREE.Mesh(new THREE.BoxGeometry(1.05, .2, .85), composite);
  seatBase.position.set(0, -.82, 1.42);
  cockpit.add(seatBase);
  cockpit.add(physicalControls);

  for (const side of [-1, 1]) {
    const wing = exterior(new THREE.Mesh(new THREE.BoxGeometry(2.2, .22, 2.15), composite));
    wing.position.set(side * 2.25, -.1, .85);
    wing.rotation.y = side * -.14;
    const wingStripe = exterior(new THREE.Mesh(new THREE.BoxGeometry(2.05, .045, .22), trim));
    wingStripe.position.set(side * 2.25, .04, .24);
    const cargoPod = exterior(new THREE.Mesh(new THREE.BoxGeometry(1.15, .82, 3.2), hullMaterial));
    cargoPod.position.set(side * 1.72, -.48, 1.0);
    const engine = exterior(new THREE.Mesh(new THREE.CylinderGeometry(.34, .48, 1.28, 16), composite));
    engine.rotation.x = Math.PI / 2;
    engine.position.set(side * .68, -.42, 2.1);
    const nozzle = exterior(new THREE.Mesh(new THREE.TorusGeometry(.44, .1, 10, 20), trim));
    nozzle.position.set(side * .68, -.42, 2.78);
    const glow = exterior(new THREE.Mesh(new THREE.ConeGeometry(.37, 1.55, 16, 1, true), exhaustMaterial));
    glow.rotation.x = Math.PI / 2;
    glow.position.set(side * .68, -.42, 3.48);
    glow.visible = false;
    ship.userData.engineGlows = ship.userData.engineGlows || [];
    ship.userData.engineGlows.push(glow);
    const engineLight = new THREE.PointLight(0x7affeb, 0, 12);
    engineLight.position.set(side * .68, -.42, 3.35);
    ship.add(engineLight);
    ship.userData.engineLights = ship.userData.engineLights || [];
    ship.userData.engineLights.push(engineLight);

    for (let i = 0; i < 3; i++) {
      const port = exterior(new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, .11, 12), glass));
      port.rotation.z = Math.PI / 2;
      port.position.set(side * 1.55, .46, -1.5 + i * 1.65);
    }
    const gear = exterior(new THREE.Mesh(shared.capsule, composite));
    gear.position.set(side * 1.38, -.74, .82);
    gear.scale.set(.55, 1.5, .55);
    gear.rotation.z = side * -.38;
    ship.userData.landingGearParts = ship.userData.landingGearParts || [];
    ship.userData.landingGearParts.push(gear);
    const navLight = exterior(new THREE.Mesh(shared.sphere, new THREE.MeshBasicMaterial({
      color: side < 0 ? 0xff706a : 0x8ef4d2
    })));
    navLight.scale.setScalar(.14);
    navLight.position.set(side * 3.35, -.03, .86);
  }

  const hullStripe = exterior(new THREE.Mesh(new THREE.BoxGeometry(.14, .035, 7.6), trim));
  hullStripe.position.set(0, .88, .25);
  for (const z of [-2.8, -1.7, -.6, .5, 1.6, 2.7]) {
    const panel = exterior(new THREE.Mesh(new THREE.BoxGeometry(.34, .028, .52), composite));
    panel.position.set(0, .91, z);
  }
  const dorsalAntenna = exterior(new THREE.Mesh(new THREE.CylinderGeometry(.028, .05, 1.25, 8), trim));
  dorsalAntenna.position.set(.05, 1.3, 1.65);
  dorsalAntenna.rotation.z = -.08;
  const radar = exterior(new THREE.Mesh(new THREE.SphereGeometry(.48, 12, 8), composite));
  radar.scale.set(1.4, .42, 1);
  radar.position.set(0, 1.0, 1.2);
  for (const side of [-1, 1]) {
    const vent = exterior(new THREE.Mesh(new THREE.BoxGeometry(.12, .035, .8), trim));
    vent.position.set(side * 1.28, .54, 2.5);
  }
  const airlockRing = exterior(new THREE.Mesh(new THREE.TorusGeometry(1.05, .1, 10, 24), trim));
  airlockRing.position.set(0, .15, 2.84);
  const shipLight = new THREE.PointLight(0x9cf2df, 0, 16);
  shipLight.position.set(0, -1.5, 0);
  ship.add(shipLight);
  ship.userData.bodyMat = hullMaterial;
  ship.userData.accentMat = trim;
  ship.userData.cockpit = cockpit;
  ship.userData.shipScale = SHIP_SCALE;
  makeShipInterior(THREE, ship);
  return { ship, shipLight };
}

export function setShipEngineState(ship, enabled) {
  ship.userData.engineOn = enabled;
  for (const glow of ship.userData.engineGlows || []) glow.visible = enabled;
  for (const light of ship.userData.engineLights || []) light.intensity = enabled ? .8 : 0;
  for (const display of ship.userData.displays || []) {
    display.tint = enabled ? '#70e9d4' : '#f28c77';
  }
}

export function setShipLandingGear(ship, down) {
  ship.userData.landingGearDown = down;
  for (const gear of ship.userData.landingGearParts || []) {
    gear.visible = down;
    gear.position.y = down ? -.74 : -.42;
  }
}

export function updateShipSystems(ship, delta, flightSpeed, heading) {
  const active = ship.userData.engineOn && flightSpeed > .1;
  for (const glow of ship.userData.engineGlows || []) {
    glow.visible = ship.userData.engineOn;
    glow.scale.y = .65 + Math.min(flightSpeed / 96, 1) * 1.25;
  }
  for (const light of ship.userData.engineLights || []) {
    light.intensity = active ? .35 + Math.min(flightSpeed / 96, 1) * 1.4 : 0;
  }
  if (ship.userData.reactor) ship.userData.reactor.rotation.z += delta * (ship.userData.engineOn ? .72 : .12);
  if (ship.userData.reactorLight) {
    ship.userData.reactorLight.intensity = ship.userData.engineOn ? 1.1 : .15;
  }
  ship.userData.displayTimer = (ship.userData.displayTimer || 0) - delta;
  if (ship.userData.displayTimer <= 0) {
    ship.userData.displayTimer = .25;
    updateShipDisplays(ship, {
      speed: flightSpeed,
      heading,
      power: ship.userData.power,
      hull: ship.userData.hullIntegrity,
      target: ship.userData.navigationTarget || 'WAYFARER'
    });
  }
}
