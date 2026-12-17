function makeSign(THREE, parent, label, color = '#91f0dc') {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 128;
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Canvas 2D context is required for station signage.');
  context.fillStyle = '#08151d';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = color;
  context.font = '600 38px monospace';
  context.fillText(label.toUpperCase(), 20, 79);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  const sign = new THREE.Mesh(
    new THREE.PlaneGeometry(3.2, .8),
    new THREE.MeshBasicMaterial({ map: texture, toneMapped: false })
  );
  parent.add(sign);
  return sign;
}

export function createStation(THREE, shared) {
  const station = new THREE.Group();
  station.position.set(0, 238, -145);
  station.userData.rooms = [];
  station.userData.consoles = [];
  station.userData.walkableAreas = [];
  station.userData.obstacles = [];

  const exterior = new THREE.Group();
  station.add(exterior);
  station.userData.exterior = exterior;
  const hull = new THREE.MeshStandardMaterial({ color: 0x87979a, metalness: .66, roughness: .38 });
  const shadowHull = new THREE.MeshStandardMaterial({ color: 0x263942, metalness: .62, roughness: .48 });
  const trim = new THREE.MeshStandardMaterial({ color: 0x9cf2df, emissive: 0x357f75, emissiveIntensity: .65 });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0x9cefe3, emissive: 0x215b61, emissiveIntensity: .16, metalness: .24,
    roughness: .12, transparent: true, opacity: .14, side: THREE.DoubleSide, depthWrite: false
  });
  const ring = new THREE.Mesh(new THREE.TorusGeometry(24, 1.15, 10, 112), hull);
  ring.rotation.x = Math.PI / 2;
  exterior.add(ring);
  station.userData.ring = ring;
  const innerRing = new THREE.Mesh(new THREE.TorusGeometry(17.5, .48, 8, 96), trim);
  innerRing.rotation.x = Math.PI / 2;
  exterior.add(innerRing);
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 6.1, 21, 20), hull);
  exterior.add(hub);
  const hubBand = new THREE.Mesh(new THREE.TorusGeometry(6.2, .38, 8, 32), trim);
  hubBand.rotation.x = Math.PI / 2;
  hubBand.position.y = 7.5;
  exterior.add(hubBand);
  const spine = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.8, 48, 12), shadowHull);
  spine.rotation.x = Math.PI / 2;
  spine.position.z = 8;
  exterior.add(spine);
  const dockingSleeve = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 3.1, 13, 12), hull);
  dockingSleeve.rotation.x = Math.PI / 2;
  dockingSleeve.position.z = 28;
  exterior.add(dockingSleeve);
  const dockingRing = new THREE.Mesh(new THREE.TorusGeometry(3.2, .32, 8, 32), trim);
  dockingRing.position.z = 34.6;
  exterior.add(dockingRing);
  for (let i = 0; i < 6; i++) {
    const angle = i * Math.PI / 3;
    const spoke = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.1, 16), hull);
    spoke.position.set(Math.cos(angle) * 11.6, Math.sin(angle) * 11.6, 0);
    spoke.rotation.z = angle;
    exterior.add(spoke);
    const window = new THREE.Mesh(new THREE.BoxGeometry(.8, .26, 4.2), new THREE.MeshBasicMaterial({
      color: i % 2 ? 0x84b9dd : 0x9cf2df, transparent: true, opacity: .8
    }));
    window.position.set(Math.cos(angle) * 19.8, Math.sin(angle) * 19.8, 0);
    window.rotation.z = angle;
    exterior.add(window);
    const module = new THREE.Mesh(new THREE.BoxGeometry(5.2, 3.4, 5.2), i % 2 ? shadowHull : hull);
    module.position.set(Math.cos(angle) * 17.4, Math.sin(angle) * 17.4, 0);
    module.rotation.z = angle;
    exterior.add(module);
    for (const side of [-1, 1]) {
      const beacon = new THREE.Mesh(shared.sphere, new THREE.MeshBasicMaterial({
        color: side < 0 ? 0x78e9d8 : 0xffc477
      }));
      beacon.scale.setScalar(.36);
      beacon.position.set(Math.cos(angle) * 20.2, Math.sin(angle) * 20.2, side * 2.5);
      exterior.add(beacon);
    }
  }
  for (const side of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.BoxGeometry(1.8, .8, 26), shadowHull);
    arm.position.set(side * 9, 0, 19);
    exterior.add(arm);
    const panel = new THREE.Mesh(new THREE.BoxGeometry(13, .22, 21), shadowHull);
    panel.position.set(side * 18, 0, 19);
    exterior.add(panel);
    for (let line = -5; line <= 5; line += 2) {
      const cell = new THREE.Mesh(new THREE.BoxGeometry(.07, .04, 20), trim);
      cell.position.set(side * 18 + line, .15, 19);
      exterior.add(cell);
    }
    const radiator = new THREE.Mesh(new THREE.BoxGeometry(3.5, 1.1, 16), hull);
    radiator.position.set(side * 27.5, -.8, 18);
    exterior.add(radiator);
    for (let fin = -4; fin <= 4; fin += 2) {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.5, .14), trim);
      strut.position.set(side * 27.5 + fin * .35, -.6, 18);
      exterior.add(strut);
    }
  }
  const antenna = new THREE.Mesh(new THREE.CylinderGeometry(.08, .14, 11, 8), hull);
  antenna.position.set(0, 14, -4);
  exterior.add(antenna);
  const antennaDish = new THREE.Mesh(new THREE.SphereGeometry(3.4, 14, 10, 0, Math.PI * 2, 0, Math.PI * .5), shadowHull);
  antennaDish.position.set(0, 18, -4);
  antennaDish.rotation.x = Math.PI;
  exterior.add(antennaDish);
  const beacon = new THREE.PointLight(0x9cf2df, 8, 105);
  beacon.position.set(0, 0, 35);
  exterior.add(beacon);
  const dockingIndicator = new THREE.PointLight(0x9cf2df, 1.6, 18);
  dockingIndicator.position.set(0, 1.5, 34.3);
  exterior.add(dockingIndicator);
  const exteriorLabel = makeSign(THREE, exterior, 'WAYFARER · ORBITAL COMMONS', '#a8f4e4');
  exteriorLabel.position.set(0, 4.5, 17.8);
  exteriorLabel.scale.setScalar(1.7);

  const interior = new THREE.Group();
  interior.visible = false;
  station.add(interior);
  station.userData.interior = interior;
  const boxGeometry = new THREE.BoxGeometry(1, 1, 1);
  const floor = new THREE.MeshStandardMaterial({ color: 0x33444c, metalness: .34, roughness: .62 });
  const wall = new THREE.MeshStandardMaterial({ color: 0x53646a, metalness: .4, roughness: .52 });
  const structural = new THREE.MeshStandardMaterial({ color: 0x233640, metalness: .6, roughness: .46 });
  const silver = new THREE.MeshStandardMaterial({ color: 0x98aaab, metalness: .58, roughness: .35 });
  const wallLight = new THREE.MeshBasicMaterial({ color: 0x9cf2df });
  const screenMat = new THREE.MeshBasicMaterial({ color: 0x65dccc });
  const amberScreen = new THREE.MeshBasicMaterial({ color: 0xffc477 });
  const medical = new THREE.MeshStandardMaterial({ color: 0xc3d1d1, metalness: .2, roughness: .65 });
  const green = new THREE.MeshStandardMaterial({ color: 0x62a982, roughness: .8 });
  const white = new THREE.MeshStandardMaterial({ color: 0xe7d8bd, roughness: .78 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x101a22, metalness: .35, roughness: .52 });
  const addBox = (material, x, y, z, width, height, depth, parent = interior) => {
    const mesh = new THREE.Mesh(boxGeometry, material);
    mesh.position.set(x, y, z);
    mesh.scale.set(width, height, depth);
    parent.add(mesh);
    return mesh;
  };
  const addObstacle = (x, z, width, depth) => {
    station.userData.obstacles.push({
      minX: x - width / 2, maxX: x + width / 2,
      minZ: z - depth / 2, maxZ: z + depth / 2
    });
  };
  const floorRoom = (x, z, width, depth) => addBox(floor, x, -.22, z, width, .44, depth);
  const wallX = (x, z, width, opening = 0) => {
    const part = (start, length) => {
      if (length > .1) {
        addBox(wall, start + length / 2, 2.45, z, length, 4.9, .3);
        addObstacle(start + length / 2, z, length, .34);
      }
    };
    if (opening) {
      part(x - width / 2, (width - opening) / 2);
      part(x + opening / 2, (width - opening) / 2);
    } else {
      addBox(wall, x, 2.45, z, width, 4.9, .3);
      addObstacle(x, z, width, .34);
    }
  };
  const wallZ = (x, z, depth, opening = 0) => {
    const part = (start, length) => {
      if (length > .1) {
        addBox(wall, x, 2.45, start + length / 2, .3, 4.9, length);
        addObstacle(x, start + length / 2, .34, length);
      }
    };
    if (opening) {
      part(z - depth / 2, (depth - opening) / 2);
      part(z + opening / 2, (depth - opening) / 2);
    } else {
      addBox(wall, x, 2.45, z, .3, 4.9, depth);
      addObstacle(x, z, .34, depth);
    }
  };
  const rooms = [
    { name: 'Grand Concourse', x: 0, z: 0, w: 24, d: 20, openings: ['north', 'south', 'east', 'west'], color: '#91f0dc', kind: 'concourse' },
    { name: 'Habitation Deck', x: -19, z: 0, w: 14, d: 20, openings: ['north', 'south', 'east'], color: '#ffd096', kind: 'residential' },
    { name: 'Market & Exchange', x: 19, z: 0, w: 14, d: 20, openings: ['north', 'south', 'west'], color: '#ffc477', kind: 'market' },
    { name: 'Medical Bay', x: -19, z: -17, w: 14, d: 14, openings: ['south'], color: '#a8dfff', kind: 'medical' },
    { name: 'Research Labs', x: 0, z: -17, w: 24, d: 14, openings: ['south', 'north'], color: '#93dfff', kind: 'research' },
    { name: 'Engineering', x: 19, z: -17, w: 14, d: 14, openings: ['south'], color: '#ffac81', kind: 'engineering' },
    { name: 'Hydroponics', x: -19, z: 17, w: 14, d: 14, openings: ['north'], color: '#9cf2ba', kind: 'hydroponics' },
    { name: 'Habitat Garden', x: 0, z: 17, w: 24, d: 14, openings: ['north'], color: '#a8f4ad', kind: 'garden' },
    { name: 'Recreation & Dining', x: 19, z: 17, w: 14, d: 14, openings: ['north'], color: '#ffd096', kind: 'recreation' },
    { name: 'Command & Navigation', x: 0, z: -29, w: 24, d: 10, openings: ['south'], color: '#ff9e87', kind: 'command' }
  ];
  const doorGap = 3.6;
  const addRoomShell = (room) => {
    floorRoom(room.x, room.z, room.w, room.d);
    wallX(room.x, room.z - room.d / 2, room.w, room.openings.includes('north') ? doorGap : 0);
    wallX(room.x, room.z + room.d / 2, room.w, room.openings.includes('south') ? doorGap : 0);
    wallZ(room.x - room.w / 2, room.z, room.d, room.openings.includes('west') ? doorGap : 0);
    wallZ(room.x + room.w / 2, room.z, room.d, room.openings.includes('east') ? doorGap : 0);
    station.userData.rooms.push(room);
    station.userData.walkableAreas.push({
      minX: room.x - room.w / 2, maxX: room.x + room.w / 2,
      minZ: room.z - room.d / 2, maxZ: room.z + room.d / 2
    });
  };
  for (const room of rooms) addRoomShell(room);
  floorRoom(0, -5, 7, 38);
  station.userData.walkableAreas.push({ minX: -3.55, maxX: 3.55, minZ: -34, maxZ: 14 });

  const frameDoor = (x, z, rotation = 0, color = wallLight) => {
    const frame = new THREE.Group();
    frame.position.set(x, 0, z);
    frame.rotation.y = rotation;
    interior.add(frame);
    addBox(silver, -1.72, 1.72, 0, .18, 3.45, .2, frame);
    addBox(silver, 1.72, 1.72, 0, .18, 3.45, .2, frame);
    addBox(color, 0, 3.46, 0, 3.55, .08, .2, frame);
    addBox(dark, -1.35, 1.56, -.08, .55, 3.05, .09, frame);
    addBox(dark, 1.35, 1.56, -.08, .55, 3.05, .09, frame);
    return frame;
  };
  frameDoor(0, -10, 0);
  frameDoor(0, 10, 0);
  frameDoor(-12, 0, Math.PI / 2);
  frameDoor(12, 0, Math.PI / 2);
  frameDoor(0, -24, 0, amberScreen);
  frameDoor(0, 12.5, 0, amberScreen);

  for (const x of [-3, 0, 3]) addBox(wallLight, x, 4.9, -4.5, .12, .07, 27);
  addBox(wallLight, 0, 4.9, 0, 18, .07, .12);
  for (const z of [-29, -23, -17, -11, -5, 1, 7, 13, 19]) {
    addBox(structural, 0, 4.55, z, 7.2, .18, .3);
  }
  for (const z of [-28, -22, -16, -10, -4, 2, 8, 14, 20]) {
    const lamp = new THREE.PointLight(0xa6f5e1, 1.15, 13);
    lamp.position.set(0, 3.8, z);
    interior.add(lamp);
  }
  for (const room of rooms) {
    const sign = makeSign(THREE, interior, room.name, room.color);
    sign.position.set(room.x, 3.65, room.z - room.d / 2 + .75);
    if (room.kind === 'residential' || room.kind === 'medical' || room.kind === 'hydroponics') sign.rotation.y = -Math.PI / 2;
    if (room.kind === 'market' || room.kind === 'engineering' || room.kind === 'recreation') sign.rotation.y = Math.PI / 2;
    if (room.kind === 'command') sign.rotation.y = 0;
  }

  for (const side of [-1, 1]) {
    const x = side * 18.8;
    for (let i = 0; i < 4; i++) {
      const z = -6.5 + i * 4.2;
      addBox(structural, x, .5, z, 1.2, 1, 1.45);
      addBox(screenMat, x, 1.1, z - .48, .85, .3, .04);
    }
    for (let i = 0; i < 3; i++) {
      addBox(white, side * 15.4, -.02, -17 + i * 4, .65, .12, 2.6);
      addBox(dark, side * 15.4, .45, -17 + i * 4, .58, .85, .12);
    }
    addBox(white, side * 19, -.04, 17, 4.5, .12, 1.2);
    addBox(structural, side * 19, .48, 14, 5.5, .9, .3);
    addBox(screenMat, side * 19, .62, 13.82, 2.7, .45, .05);
  }

  for (const x of [-7, -3.5, 0, 3.5, 7]) {
    const kiosk = addBox(structural, x, .75, -1.5, 2.3, 1.5, 1.1);
    kiosk.rotation.y = x < 0 ? .08 : -.08;
    addBox(screenMat, x, 1.25, -2.08, 1.8, .42, .05);
    addBox(silver, x, 1.52, -1.5, 1.7, .08, .6);
    addObstacle(x, -1.5, 2.3, 1.1);
  }
  for (const [x, z] of [[-8, -5], [8, -5], [-8, 5], [8, 5]]) {
    addBox(white, x, .18, z, 2.5, .35, 1.15);
    for (const side of [-1, 1]) addBox(structural, x + side * .8, .7, z, .35, 1.1, .35);
  }
  const stationServices = [
    { x: 18.8, z: -4.5, action: 'trade', label: 'EXCHANGE · TRADE 2 ICE FOR ALLOY' },
    { x: -18.8, z: -22.3, action: 'medical', label: 'MEDICAL · RESTORE SUIT & OXYGEN' },
    { x: 18.8, z: -19, action: 'engineering', label: 'ENGINEERING · REPAIR & RECHARGE' },
    { x: 10, z: -19, action: 'research', label: 'RESEARCH · SURVEY LOG' },
    { x: 0, z: -30, action: 'navigation', label: 'NAVIGATION · FLIGHT PLANS' },
    { x: 10, z: 17, action: 'garden', label: 'GARDEN · COLLECT FROST GLASS' },
    { x: 0, z: 0, action: 'services', label: 'CONCOURSE · STATION SERVICES' }
  ];
  for (const item of stationServices) {
    addBox(structural, item.x, .85, item.z, 1.75, 1.7, .75);
    addBox(item.action === 'engineering' ? amberScreen : screenMat, item.x, 1.22, item.z - .4, 1.38, .62, .05);
    station.userData.consoles.push(item);
    addObstacle(item.x, item.z, 1.8, .8);
  }

  for (let i = 0; i < 5; i++) {
    const x = -8 + i * 4;
    addBox(structural, x, .12, 17.2, 2.5, .3, 5.2);
    addObstacle(x, 17.2, 2.5, 5.2);
    for (let j = 0; j < 5; j++) {
      const trunk = new THREE.Mesh(new THREE.CylinderGeometry(.05, .1, .6 + (j % 2) * .35, 6), i % 2 ? green : white);
      trunk.position.set(x - .72 + (j % 2) * .72, .62, 15.5 + Math.floor(j / 2) * 1.15);
      interior.add(trunk);
      const leaf = new THREE.Mesh(shared.treeCrown, new THREE.MeshStandardMaterial({
        color: j % 2 ? 0x79c08c : 0x92d8a2, roughness: .76, emissive: 0x173b22, emissiveIntensity: .08
      }));
      leaf.scale.set(.55, .65, .55);
      leaf.position.copy(trunk.position).add(new THREE.Vector3(0, .45, 0));
      interior.add(leaf);
    }
  }
  for (let i = 0; i < 4; i++) {
    const tableX = -6 + i * 4;
    addBox(white, tableX, .68, 17, 1.55, .12, 1.1);
    for (const side of [-1, 1]) addBox(structural, tableX + side * .92, .32, 17, .34, .6, .35);
  }
  const habitatDome = new THREE.Mesh(new THREE.SphereGeometry(11, 32, 18, 0, Math.PI * 2, 0, Math.PI / 2), glass);
  habitatDome.position.set(0, 1.7, 17);
  interior.add(habitatDome);
  const domeRing = new THREE.Mesh(new THREE.TorusGeometry(11, .13, 8, 64), trim);
  domeRing.rotation.x = Math.PI / 2;
  domeRing.position.set(0, 1.7, 17);
  interior.add(domeRing);

  const medBed = addBox(medical, -18.5, .05, -17, 3.5, .32, 1.5);
  medBed.rotation.y = Math.PI / 2;
  addObstacle(-18.5, -17, 1.5, 3.5);
  for (const x of [-21, -17, -13]) {
    addBox(white, x, .3, -20.6, 2.4, .6, 1.2);
    addBox(screenMat, x, 1.1, -21.25, 1.7, .6, .05);
    addObstacle(x, -20.6, 2.4, 1.2);
  }
  for (let i = 0; i < 4; i++) {
    const x = -8 + i * 5;
    addBox(structural, x, .6, -18, 3.1, 1.1, 1.8);
    addBox(amberScreen, x, .9, -18.95, 1.65, .45, .05);
    addObstacle(x, -18, 3.1, 1.8);
  }
  const reactorCore = new THREE.Group();
  reactorCore.position.set(19, 1.1, -17);
  for (let i = 0; i < 3; i++) {
    const cylinder = new THREE.Mesh(new THREE.CylinderGeometry(.7 + i * .15, .9 + i * .15, 2.6, 12), structural);
    cylinder.position.set(-3.8 + i * 3.8, 0, 0);
    reactorCore.add(cylinder);
    addObstacle(19 - 3.8 + i * 3.8, -17, 2.4, 2.4);
    const reactorRing = new THREE.Mesh(new THREE.TorusGeometry(1.15 + i * .1, .09, 8, 24), i % 2 ? amberScreen : trim);
    reactorRing.rotation.x = Math.PI / 2;
    reactorRing.position.set(-3.8 + i * 3.8, -.3, 0);
    reactorCore.add(reactorRing);
  }
  interior.add(reactorCore);
  station.userData.reactor = reactorCore;

  for (let i = 0; i < 5; i++) {
    const sofaX = 14.5 + (i % 2) * 8;
    const sofaZ = 14 + Math.floor(i / 2) * 3;
    addBox(white, sofaX, .28, sofaZ, 3.4, .6, 1.1);
    addBox(structural, sofaX, .73, sofaZ + .38, 3.4, .75, .32);
    addBox(amberScreen, sofaX, .65, sofaZ - .65, 1.6, .12, .9);
  }
  const commandConsole = addBox(structural, 0, .75, -29, 13, 1.5, 1.1);
  commandConsole.rotation.y = Math.PI;
  for (let x = -5; x <= 5; x += 2.5) addBox(screenMat, x, 1.35, -28.35, 1.6, .48, .05);

  for (const [x, z] of [[0, 0], [-8, -5], [8, -5], [0, -13], [0, 8], [0, 21]]) {
    const light = new THREE.PointLight(0xa6f5e1, 1.4, 23);
    light.position.set(x, 4.7, z);
    interior.add(light);
  }
  const viewportWorld = new THREE.Mesh(shared.sphere, new THREE.MeshStandardMaterial({
    color: 0x719fba, roughness: .92, emissive: 0x243b53, emissiveIntensity: .28
  }));
  viewportWorld.scale.setScalar(8);
  viewportWorld.position.set(0, 2.6, -43);
  interior.add(viewportWorld);
  station.userData.viewportWorld = viewportWorld;
  return { station, position: station.position };
}
