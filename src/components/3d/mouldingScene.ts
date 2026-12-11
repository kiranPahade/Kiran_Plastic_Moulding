import * as THREE from 'three';

export interface MaterialOption {
  id: string;
  name: string;
  code: string;
  description: string;
  color: number;
  roughness: number;
  metalness: number;
  transmission?: number;
  ior?: number;
  wireframe?: boolean;
  emissive?: number;
  emissiveIntensity?: number;
  density: string;
  shrinkage: string;
  meltTemp: string;
}

export const MATERIAL_PRESETS: MaterialOption[] = [
  {
    id: 'abs-black',
    name: 'ABS Matte Black',
    code: 'PA-757 / ABS-HI',
    description: 'High-impact engineering grade. Superior dimensional stability & matte surface finish.',
    color: 0x181a1d,
    roughness: 0.65,
    metalness: 0.08,
    density: '1.05 g/cm³',
    shrinkage: '0.4 - 0.7%',
    meltTemp: '220 - 260°C',
  },
  {
    id: 'pc-clear',
    name: 'Polycarbonate Optical',
    code: 'LEXAN™ 141R / PC',
    description: 'Ultra-clear optical grade with high impact strength, glass-like internal refraction.',
    color: 0xeef5fc,
    roughness: 0.04,
    metalness: 0.02,
    transmission: 0.94,
    ior: 1.586,
    density: '1.20 g/cm³',
    shrinkage: '0.5 - 0.7%',
    meltTemp: '280 - 320°C',
  },
  {
    id: 'nylon-grey',
    name: 'PA66 Nylon Industrial',
    code: 'ZYTEL® 101L / PA66',
    description: 'Heavy industrial polyamide. High thermal endurance, fatigue resistance & mechanical stiffness.',
    color: 0x4a5059,
    roughness: 0.42,
    metalness: 0.16,
    density: '1.14 g/cm³',
    shrinkage: '1.2 - 1.8%',
    meltTemp: '260 - 295°C',
  },
  {
    id: 'pp-orange',
    name: 'PP Safety Orange',
    code: 'REPOL H110MA / PP',
    description: 'High-visibility chemical resistant polymer. Flexible hinge capability & zero moisture absorption.',
    color: 0xff6b00,
    roughness: 0.36,
    metalness: 0.05,
    density: '0.90 g/cm³',
    shrinkage: '1.5 - 2.2%',
    meltTemp: '200 - 240°C',
  },
  {
    id: 'pom-white',
    name: 'POM Delrin White',
    code: 'DELRIN® 500P / POM',
    description: 'Ultra-low friction homopolymer acetal. High creep resistance for precision gears & snap-fits.',
    color: 0xf2f4f8,
    roughness: 0.28,
    metalness: 0.06,
    density: '1.42 g/cm³',
    shrinkage: '1.8 - 2.5%',
    meltTemp: '190 - 215°C',
  },
  {
    id: 'cad-wire',
    name: 'CAD Holographic Mesh',
    code: 'STEP / IGES WIRE',
    description: 'Diagnostic wireframe view showing parting lines, draft angles (1.5°), and mold wall thickness.',
    color: 0x00e5ff,
    roughness: 0.2,
    metalness: 0.8,
    wireframe: true,
    emissive: 0x00e5ff,
    emissiveIntensity: 0.6,
    density: 'CAD Model',
    shrinkage: 'Nominal 0.0%',
    meltTemp: 'CAE Simulation',
  },
];

// Reusable industrial materials
export function createSteelMaterial(roughness = 0.35, metalness = 0.85, color = 0xc5cad1): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color,
    roughness,
    metalness,
  });
}

export function createDarkSteelMaterial(): THREE.MeshStandardMaterial {
  return new THREE.MeshStandardMaterial({
    color: 0x2e3138,
    roughness: 0.5,
    metalness: 0.75,
  });
}

// Generate the high-precision plastic moulded component
export function createPrecisionComponent(activeMatOption: MaterialOption): {
  group: THREE.Group;
  componentMesh: THREE.Mesh;
  wireframeMesh: THREE.LineSegments;
  moltenMesh: THREE.Mesh;
  updateMaterial: (opt: MaterialOption) => void;
} {
  const group = new THREE.Group();
  group.name = 'PrecisionComponentGroup';

  // Construct intricate procedural geometry: Main body + rim + interior bore + 6 reinforced ribs
  const componentGeo = new THREE.BufferGeometry();
  
  // Create a composite lathe geometry for an industrial precision cap/flange connector
  const points: THREE.Vector2[] = [
    new THREE.Vector2(0, -0.6),
    new THREE.Vector2(0.5, -0.6),
    new THREE.Vector2(0.5, -0.4),
    new THREE.Vector2(0.85, -0.4),
    new THREE.Vector2(0.9, -0.35),
    new THREE.Vector2(0.9, 0.2),
    new THREE.Vector2(1.15, 0.2),
    new THREE.Vector2(1.2, 0.25),
    new THREE.Vector2(1.2, 0.45),
    new THREE.Vector2(1.12, 0.5),
    new THREE.Vector2(0.95, 0.5),
    new THREE.Vector2(0.95, 0.35),
    new THREE.Vector2(0.7, 0.35),
    new THREE.Vector2(0.7, -0.2),
    new THREE.Vector2(0.4, -0.2),
    new THREE.Vector2(0.4, -0.45),
    new THREE.Vector2(0, -0.45),
  ];

  const mainLathe = new THREE.LatheGeometry(points, 36);

  // Create component material
  const componentMaterial = new THREE.MeshPhysicalMaterial({
    color: activeMatOption.color,
    roughness: activeMatOption.roughness,
    metalness: activeMatOption.metalness,
    transmission: activeMatOption.transmission ?? 0,
    ior: activeMatOption.ior ?? 1.5,
    wireframe: activeMatOption.wireframe ?? false,
    emissive: activeMatOption.emissive ?? 0x000000,
    emissiveIntensity: activeMatOption.emissiveIntensity ?? 0,
    clearcoat: activeMatOption.id === 'pc-clear' ? 0.8 : 0.1,
    clearcoatRoughness: 0.1,
  });

  const componentMesh = new THREE.Mesh(mainLathe, componentMaterial);
  componentMesh.castShadow = true;
  componentMesh.receiveShadow = true;
  group.add(componentMesh);

  // Add 6 radial reinforcing engineering ribs
  const ribGeo = new THREE.BoxGeometry(0.12, 0.28, 0.45);
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const rib = new THREE.Mesh(ribGeo, componentMaterial);
    rib.position.set(Math.cos(angle) * 0.78, 0.05, Math.sin(angle) * 0.78);
    rib.rotation.y = -angle;
    rib.castShadow = true;
    componentMesh.add(rib);
  }

  // Add CAD wireframe overlay lines (blueprints aesthetic)
  const wireGeo = new THREE.WireframeGeometry(mainLathe);
  const wireMat = new THREE.LineBasicMaterial({
    color: 0x00e5ff,
    transparent: true,
    opacity: 0.22,
    linewidth: 1,
  });
  const wireframeMesh = new THREE.LineSegments(wireGeo, wireMat);
  wireframeMesh.visible = false;
  group.add(wireframeMesh);

  // Molten injection version of the part (starts glowing bright orange inside the mould)
  const moltenMat = new THREE.MeshStandardMaterial({
    color: 0xff6b00,
    emissive: 0xff4800,
    emissiveIntensity: 2.2,
    roughness: 0.2,
    metalness: 0.1,
    transparent: true,
    opacity: 0.0,
  });
  const moltenMesh = new THREE.Mesh(mainLathe.clone(), moltenMat);
  group.add(moltenMesh);

  const updateMaterial = (opt: MaterialOption) => {
    componentMaterial.color.setHex(opt.color);
    componentMaterial.roughness = opt.roughness;
    componentMaterial.metalness = opt.metalness;
    componentMaterial.transmission = opt.transmission ?? 0;
    componentMaterial.ior = opt.ior ?? 1.5;
    componentMaterial.wireframe = opt.wireframe ?? false;
    componentMaterial.emissive.setHex(opt.emissive ?? 0x000000);
    componentMaterial.emissiveIntensity = opt.emissiveIntensity ?? 0;
    componentMaterial.clearcoat = opt.id === 'pc-clear' ? 0.8 : 0.1;
    componentMaterial.needsUpdate = true;

    if (opt.wireframe) {
      wireframeMesh.visible = true;
      wireMat.opacity = 0.8;
    } else {
      wireframeMesh.visible = false;
    }
  };

  return {
    group,
    componentMesh,
    wireframeMesh,
    moltenMesh,
    updateMaterial,
  };
}

// Create the injection moulding machine assembly
export function createInjectionMouldingRig() {
  const rig = new THREE.Group();
  rig.name = 'InjectionMouldingMachineRig';

  const steelMat = createSteelMaterial(0.28, 0.9, 0xd4d8de);
  const darkSteelMat = createDarkSteelMaterial();
  const warningOrangeMat = new THREE.MeshStandardMaterial({
    color: 0xff6b00,
    roughness: 0.4,
    metalness: 0.2,
  });

  // 1. BASE MACHINE BED & HYDRAULIC FRAME
  const baseBedGeo = new THREE.BoxGeometry(11, 0.7, 4.2);
  const baseBed = new THREE.Mesh(baseBedGeo, darkSteelMat);
  baseBed.position.set(0, -2.15, 0);
  baseBed.receiveShadow = true;
  rig.add(baseBed);

  // Machine bed warning stripe trim
  const stripeGeo = new THREE.BoxGeometry(10.8, 0.08, 0.04);
  const stripe = new THREE.Mesh(stripeGeo, warningOrangeMat);
  stripe.position.set(0, -1.85, 2.12);
  rig.add(stripe);

  // 2. FOUR PRECISION TIE BARS (guide columns along Z axis)
  const tieBarRadius = 0.16;
  const tieBarLength = 8.5;
  const tieBarGeo = new THREE.CylinderGeometry(tieBarRadius, tieBarRadius, tieBarLength, 24);
  tieBarGeo.rotateZ(Math.PI / 2); // align along X axis

  const tieBarOffsets = [
    { y: -0.6, z: -1.2 },
    { y: -0.6, z: 1.2 },
    { y: 1.2, z: -1.2 },
    { y: 1.2, z: 1.2 },
  ];

  tieBarOffsets.forEach((offset, idx) => {
    const bar = new THREE.Mesh(tieBarGeo, steelMat);
    bar.position.set(-0.5, offset.y, offset.z);
    bar.castShadow = true;
    rig.add(bar);

    // End lock nuts
    const nutGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.2, 6);
    nutGeo.rotateZ(Math.PI / 2);
    const nut1 = new THREE.Mesh(nutGeo, darkSteelMat);
    nut1.position.set(-4.7, offset.y, offset.z);
    const nut2 = new THREE.Mesh(nutGeo, darkSteelMat);
    nut2.position.set(3.7, offset.y, offset.z);
    rig.add(nut1);
    rig.add(nut2);
  });

  // 3. FIXED PLATEN (Stationary, bolted at X = 0.8)
  const platenGeo = new THREE.BoxGeometry(0.7, 3.2, 3.2);
  const fixedPlaten = new THREE.Mesh(platenGeo, steelMat);
  fixedPlaten.position.set(0.8, 0.3, 0);
  fixedPlaten.castShadow = true;
  fixedPlaten.receiveShadow = true;
  rig.add(fixedPlaten);

  // Center locating ring & sprue bushing
  const locatingRingGeo = new THREE.TorusGeometry(0.45, 0.06, 16, 32);
  locatingRingGeo.rotateY(Math.PI / 2);
  const locatingRing = new THREE.Mesh(locatingRingGeo, warningOrangeMat);
  locatingRing.position.set(0.44, 0.3, 0);
  rig.add(locatingRing);

  // 4. FIXED MOULD HALF (Bolted to fixed platen)
  const mouldHalfGeo = new THREE.BoxGeometry(0.55, 2.0, 2.0);
  const fixedMould = new THREE.Mesh(mouldHalfGeo, steelMat);
  fixedMould.position.set(0.2, 0.3, 0);
  fixedMould.castShadow = true;
  fixedMould.receiveShadow = true;
  rig.add(fixedMould);

  // Cooling water line manifolds on fixed mould
  const coolingLineGeo = new THREE.CylinderGeometry(0.06, 0.06, 2.2, 12);
  coolingLineGeo.rotateX(Math.PI / 2);
  const coolingLine1 = new THREE.Mesh(coolingLineGeo, warningOrangeMat);
  coolingLine1.position.set(0.2, 1.25, 0);
  rig.add(coolingLine1);

  // 5. MOVING PLATEN & MOVING MOULD HALF (Slides along X axis)
  const movingPlatenGroup = new THREE.Group();
  movingPlatenGroup.name = 'MovingPlatenGroup';

  const movingPlaten = new THREE.Mesh(platenGeo, steelMat);
  movingPlaten.position.set(-2.6, 0.3, 0);
  movingPlaten.castShadow = true;
  movingPlaten.receiveShadow = true;
  movingPlatenGroup.add(movingPlaten);

  const movingMould = new THREE.Mesh(mouldHalfGeo, steelMat);
  movingMould.position.set(-2.0, 0.3, 0);
  movingMould.castShadow = true;
  movingMould.receiveShadow = true;
  movingPlatenGroup.add(movingMould);

  // 4 Leader guide pins on moving mould
  const guidePinGeo = new THREE.CylinderGeometry(0.09, 0.09, 0.65, 16);
  guidePinGeo.rotateZ(Math.PI / 2);
  const pinOffsets = [
    { y: -0.6, z: -0.6 },
    { y: -0.6, z: 0.6 },
    { y: 0.6, z: -0.6 },
    { y: 0.6, z: 0.6 },
  ];
  pinOffsets.forEach((p) => {
    const pin = new THREE.Mesh(guidePinGeo, steelMat);
    pin.position.set(-1.6, 0.3 + p.y, p.z);
    movingPlatenGroup.add(pin);
  });

  // 4 Ejector pins (protrude when ejecting)
  const ejectorPinsGroup = new THREE.Group();
  ejectorPinsGroup.name = 'EjectorPinsGroup';
  const ejectorPinGeo = new THREE.CylinderGeometry(0.04, 0.04, 0.7, 12);
  ejectorPinGeo.rotateZ(Math.PI / 2);
  const ejectorOffsets = [
    { y: -0.22, z: -0.22 },
    { y: -0.22, z: 0.22 },
    { y: 0.22, z: -0.22 },
    { y: 0.22, z: 0.22 },
  ];
  ejectorOffsets.forEach((e) => {
    const pin = new THREE.Mesh(ejectorPinGeo, warningOrangeMat);
    pin.position.set(-1.7, 0.3 + e.y, e.z);
    ejectorPinsGroup.add(pin);
  });
  movingPlatenGroup.add(ejectorPinsGroup);

  rig.add(movingPlatenGroup);

  // 6. INJECTION BARREL & HEATING BANDS (Stationed on the right side)
  const barrelGroup = new THREE.Group();
  barrelGroup.name = 'InjectionBarrelGroup';
  barrelGroup.position.set(1.15, 0.3, 0);

  // Hardened steel nozzle tip
  const nozzleGeo = new THREE.ConeGeometry(0.24, 0.5, 24);
  nozzleGeo.rotateZ(-Math.PI / 2);
  const nozzle = new THREE.Mesh(nozzleGeo, steelMat);
  nozzle.position.set(-0.25, 0, 0);
  barrelGroup.add(nozzle);

  // Main injection cylinder barrel
  const barrelRadius = 0.36;
  const barrelLength = 4.2;
  const barrelGeo = new THREE.CylinderGeometry(barrelRadius, barrelRadius, barrelLength, 32);
  barrelGeo.rotateZ(Math.PI / 2);
  const barrel = new THREE.Mesh(barrelGeo, darkSteelMat);
  barrel.position.set(2.1, 0, 0);
  barrel.castShadow = true;
  barrelGroup.add(barrel);

  // 4 External Heating Band Rings (Glow orange during melting)
  const heatingBands: THREE.Mesh[] = [];
  const bandMat = new THREE.MeshStandardMaterial({
    color: 0x331505,
    emissive: 0xff4500,
    emissiveIntensity: 0.15, // will pulse up to 2.4 when heating
    roughness: 0.3,
    metalness: 0.8,
  });

  const bandGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.4, 24);
  bandGeo.rotateZ(Math.PI / 2);

  const bandPositions = [0.6, 1.4, 2.2, 3.0];
  bandPositions.forEach((xPos) => {
    const band = new THREE.Mesh(bandGeo, bandMat.clone());
    band.position.set(xPos, 0, 0);
    barrelGroup.add(band);
    heatingBands.push(band);
  });

  // 7. RECIPROCATING INJECTION SCREW (Internal / visible through cutaway)
  const screwGroup = new THREE.Group();
  screwGroup.name = 'InjectionScrewGroup';
  const screwCoreGeo = new THREE.CylinderGeometry(0.18, 0.18, 3.6, 24);
  screwCoreGeo.rotateZ(Math.PI / 2);
  const screwCore = new THREE.Mesh(screwCoreGeo, steelMat);
  screwGroup.add(screwCore);

  // Helical screw flights
  const flightCount = 14;
  for (let f = 0; f < flightCount; f++) {
    const flightGeo = new THREE.TorusGeometry(0.28, 0.05, 12, 24);
    flightGeo.rotateY(Math.PI / 2);
    flightGeo.rotateZ(f * 0.45);
    const flight = new THREE.Mesh(flightGeo, steelMat);
    flight.position.set(-1.6 + f * 0.25, 0, 0);
    screwGroup.add(flight);
  }
  screwGroup.position.set(2.4, 0, 0);
  barrelGroup.add(screwGroup);

  // 8. HOPPER ATTACHMENT (Raw polymer feed throat on top of barrel)
  const feedThroatGeo = new THREE.CylinderGeometry(0.3, 0.35, 0.6, 24);
  const feedThroat = new THREE.Mesh(feedThroatGeo, darkSteelMat);
  feedThroat.position.set(3.4, 0.55, 0);
  barrelGroup.add(feedThroat);

  rig.add(barrelGroup);

  return {
    rig,
    movingPlatenGroup,
    ejectorPinsGroup,
    barrelGroup,
    heatingBands,
    screwGroup,
  };
}

// Create the sleek industrial hopper unit for Scene 1
export function createHopperUnit() {
  const hopperGroup = new THREE.Group();
  hopperGroup.name = 'HopperUnitGroup';

  const steelMat = createSteelMaterial(0.25, 0.9, 0xdfe3e8);
  const darkSteel = createDarkSteelMaterial();
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x90c4de,
    transmission: 0.85,
    opacity: 1,
    transparent: true,
    roughness: 0.1,
    ior: 1.52,
    reflectivity: 0.5,
  });

  // Top lid collar
  const lidGeo = new THREE.CylinderGeometry(1.65, 1.6, 0.2, 36);
  const lid = new THREE.Mesh(lidGeo, steelMat);
  lid.position.set(0, 3.5, 0);
  hopperGroup.add(lid);

  // Cylindrical upper hopper body
  const upperBodyGeo = new THREE.CylinderGeometry(1.6, 1.6, 1.8, 36);
  const upperBody = new THREE.Mesh(upperBodyGeo, steelMat);
  upperBody.position.set(0, 2.5, 0);
  hopperGroup.add(upperBody);

  // Transparent level observation sight glass panel
  const sightGlassGeo = new THREE.CylinderGeometry(1.62, 1.62, 1.2, 36, 1, true, -Math.PI / 6, Math.PI / 3);
  const sightGlass = new THREE.Mesh(sightGlassGeo, glassMat);
  sightGlass.position.set(0, 2.5, 0);
  hopperGroup.add(sightGlass);

  // Conical funnel transition
  const coneGeo = new THREE.CylinderGeometry(1.6, 0.5, 2.2, 36);
  const cone = new THREE.Mesh(coneGeo, steelMat);
  cone.position.set(0, 0.5, 0);
  hopperGroup.add(cone);

  // Bottom shutoff valve & throat collar
  const throatGeo = new THREE.CylinderGeometry(0.5, 0.45, 0.8, 32);
  const throat = new THREE.Mesh(throatGeo, darkSteel);
  throat.position.set(0, -1.0, 0);
  hopperGroup.add(throat);

  // Manual shutoff slide plate handle
  const handleGeo = new THREE.BoxGeometry(1.2, 0.08, 0.25);
  const handleMat = new THREE.MeshStandardMaterial({ color: 0xff6b00, roughness: 0.3 });
  const handle = new THREE.Mesh(handleGeo, handleMat);
  handle.position.set(0.6, -0.9, 0);
  hopperGroup.add(handle);

  // Pneumatic loader hose fitting on top
  const loaderPipeGeo = new THREE.CylinderGeometry(0.2, 0.2, 1.2, 16);
  loaderPipeGeo.rotateZ(Math.PI / 6);
  const loaderPipe = new THREE.Mesh(loaderPipeGeo, darkSteel);
  loaderPipe.position.set(0.6, 4.0, 0);
  hopperGroup.add(loaderPipe);

  return hopperGroup;
}

// Particle simulation for polymer pellets streaming into the chamber
export function createPelletParticleStream(count = 350) {
  const pelletGeo = new THREE.DodecahedronGeometry(0.065, 0);
  const pelletMat = new THREE.MeshStandardMaterial({
    roughness: 0.3,
    metalness: 0.1,
  });

  const instancedMesh = new THREE.InstancedMesh(pelletGeo, pelletMat, count);
  instancedMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);

  // Palette of polymer pellets: orange, grey, translucent white, cyan, black
  const colors = [
    new THREE.Color(0xff6b00), // Warning Orange virgin pellets
    new THREE.Color(0x2e3138), // Carbon black masterbatch
    new THREE.Color(0xd1d5db), // Natural poly silver
    new THREE.Color(0x00e5ff), // Cyan process tracer
    new THREE.Color(0xf2f4f8), // Natural Delrin white
    new THREE.Color(0xff8533), // Flame retardant orange
  ];

  const dummy = new THREE.Object3D();
  const velocities: { x: number; y: number; z: number; rotX: number; rotY: number; rotZ: number }[] = [];
  const positions: { x: number; y: number; z: number; startY: number }[] = [];

  for (let i = 0; i < count; i++) {
    // Random position inside the hopper funnel
    const rad = Math.random() * 0.9;
    const angle = Math.random() * Math.PI * 2;
    const y = 3.6 - Math.random() * 5.2;

    const x = Math.cos(angle) * rad * (y > 0 ? (y / 3.6) : 0.3);
    const z = Math.sin(angle) * rad * (y > 0 ? (y / 3.6) : 0.3);

    positions.push({ x, y, z, startY: 3.6 + Math.random() * 1.5 });
    velocities.push({
      x: (Math.random() - 0.5) * 0.01,
      y: -0.035 - Math.random() * 0.03,
      z: (Math.random() - 0.5) * 0.01,
      rotX: (Math.random() - 0.5) * 0.08,
      rotY: (Math.random() - 0.5) * 0.08,
      rotZ: (Math.random() - 0.5) * 0.08,
    });

    dummy.position.set(x, y, z);
    dummy.scale.setScalar(0.7 + Math.random() * 0.6);
    dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
    dummy.updateMatrix();
    instancedMesh.setMatrixAt(i, dummy.matrix);

    const c = colors[i % colors.length];
    instancedMesh.setColorAt(i, c);
  }

  if (instancedMesh.instanceColor) {
    instancedMesh.instanceColor.needsUpdate = true;
  }
  instancedMesh.instanceMatrix.needsUpdate = true;

  const update = () => {
    for (let i = 0; i < count; i++) {
      const p = positions[i];
      const v = velocities[i];

      p.y += v.y;
      p.x += v.x;
      p.z += v.z;

      // Constrain inside funnel as it goes down
      const funnelRad = Math.max(0.18, (p.y + 1.2) * 0.35);
      const currentRad = Math.sqrt(p.x * p.x + p.z * p.z);
      if (currentRad > funnelRad && p.y > -1.5) {
        p.x *= 0.94;
        p.z *= 0.94;
      }

      // Reset when entering barrel chamber
      if (p.y < -2.2) {
        p.y = p.startY;
        const angle = Math.random() * Math.PI * 2;
        const rad = Math.random() * 0.85;
        p.x = Math.cos(angle) * rad;
        p.z = Math.sin(angle) * rad;
      }

      dummy.position.set(p.x, p.y, p.z);
      dummy.rotation.x += v.rotX;
      dummy.rotation.y += v.rotY;
      dummy.rotation.z += v.rotZ;
      dummy.updateMatrix();
      instancedMesh.setMatrixAt(i, dummy.matrix);
    }
    instancedMesh.instanceMatrix.needsUpdate = true;
  };

  return {
    mesh: instancedMesh,
    update,
  };
}
