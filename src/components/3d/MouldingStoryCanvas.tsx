import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  MaterialOption,
  createInjectionMouldingRig,
  createHopperUnit,
  createPelletParticleStream,
  createPrecisionComponent,
} from './mouldingScene';

interface MouldingStoryCanvasProps {
  scrollProgress: number;
  activeMaterial: MaterialOption;
  wireframeMode: boolean;
  explodedView: boolean;
  lightingPreset: string;
  onTelemetryUpdate?: (data: {
    sceneIndex: 0 | 1 | 2;
    screwPosition: number;
    mouldClosed: boolean;
    barrelTemp: number;
    clampTonnage: number;
  }) => void;
  className?: string;
}

export const MouldingStoryCanvas: React.FC<MouldingStoryCanvasProps> = ({
  scrollProgress,
  activeMaterial,
  wireframeMode,
  explodedView,
  lightingPreset,
  onTelemetryUpdate,
  className = '',
}) => {
  const mountRef = useRef<HTMLDivElement>(null);

  const stateRef = useRef<{
    scrollProgress: number;
    activeMaterial: MaterialOption;
    wireframeMode: boolean;
    explodedView: boolean;
    lightingPreset: string;
    isDragging: boolean;
    prevMouseX: number;
    prevMouseY: number;
    userRotationX: number;
    userRotationY: number;
    targetUserRotX: number;
    targetUserRotY: number;
    screenShake: number;
    lastMouldClosed: boolean;
  }>({
    scrollProgress,
    activeMaterial,
    wireframeMode,
    explodedView,
    lightingPreset,
    isDragging: false,
    prevMouseX: 0,
    prevMouseY: 0,
    userRotationX: 0,
    userRotationY: 0,
    targetUserRotX: 0,
    targetUserRotY: 0,
    screenShake: 0,
    lastMouldClosed: false,
  });

  useEffect(() => {
    stateRef.current.scrollProgress = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    stateRef.current.activeMaterial = activeMaterial;
  }, [activeMaterial]);

  useEffect(() => {
    stateRef.current.wireframeMode = wireframeMode;
  }, [wireframeMode]);

  useEffect(() => {
    stateRef.current.explodedView = explodedView;
  }, [explodedView]);

  useEffect(() => {
    stateRef.current.lightingPreset = lightingPreset;
  }, [lightingPreset]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x111317);
    scene.fog = new THREE.FogExp2(0x111317, 0.035);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 3.5, 9.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2.0));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xd9e5f5, 2.4);
    keyLight.position.set(6, 12, 8);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    scene.add(keyLight);

    const orangeRimLight = new THREE.DirectionalLight(0xff6b00, 2.0);
    orangeRimLight.position.set(-8, 4, -4);
    scene.add(orangeRimLight);

    const cyanPointLight = new THREE.PointLight(0x00e5ff, 2.0, 14);
    cyanPointLight.position.set(-1.0, 1.5, 3.0);
    scene.add(cyanPointLight);

    const floorGeo = new THREE.PlaneGeometry(50, 50);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x0c0e12,
      roughness: 0.85,
      metalness: 0.3,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.5;
    floor.receiveShadow = true;
    scene.add(floor);

    const gridHelper = new THREE.GridHelper(30, 30, 0xff6b00, 0x22262e);
    gridHelper.position.y = -2.48;
    scene.add(gridHelper);

    // Hopper & Pellets
    const hopperUnit = createHopperUnit();
    hopperUnit.position.set(2.8, 0.4, 0);
    scene.add(hopperUnit);

    const pelletStream = createPelletParticleStream(320);
    pelletStream.mesh.position.set(2.8, 0.4, 0);
    scene.add(pelletStream.mesh);

    // Injection Moulding Rig
    const machineAssembly = createInjectionMouldingRig();
    scene.add(machineAssembly.rig);

    // Precision Moulded Component
    const componentData = createPrecisionComponent(stateRef.current.activeMaterial);
    scene.add(componentData.group);

    // Drag rotate
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      stateRef.current.isDragging = true;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      stateRef.current.prevMouseX = clientX;
      stateRef.current.prevMouseY = clientY;
    };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      if (!stateRef.current.isDragging) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      const deltaX = clientX - stateRef.current.prevMouseX;
      const deltaY = clientY - stateRef.current.prevMouseY;

      stateRef.current.targetUserRotY += deltaX * 0.006;
      stateRef.current.targetUserRotX += deltaY * 0.006;
      stateRef.current.targetUserRotX = Math.max(-0.6, Math.min(0.6, stateRef.current.targetUserRotX));

      stateRef.current.prevMouseX = clientX;
      stateRef.current.prevMouseY = clientY;
    };

    const onPointerUp = () => {
      stateRef.current.isDragging = false;
    };

    const domElement = renderer.domElement;
    domElement.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);
    domElement.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();
      const progress = stateRef.current.scrollProgress;

      pelletStream.update();

      stateRef.current.userRotationX += (stateRef.current.targetUserRotX - stateRef.current.userRotationX) * 0.08;
      stateRef.current.userRotationY += (stateRef.current.targetUserRotY - stateRef.current.userRotationY) * 0.08;

      if (stateRef.current.screenShake > 0.001) {
        stateRef.current.screenShake *= 0.88;
      } else {
        stateRef.current.screenShake = 0;
      }

      componentData.updateMaterial(stateRef.current.activeMaterial);

      const preset = stateRef.current.lightingPreset;
      if (preset === 'laser') {
        cyanPointLight.intensity = 4.0;
        keyLight.intensity = 1.2;
        orangeRimLight.intensity = 2.5;
      } else if (preset === 'daylight') {
        cyanPointLight.intensity = 1.0;
        keyLight.intensity = 3.2;
        orangeRimLight.intensity = 0.8;
      } else {
        cyanPointLight.intensity = 2.0;
        keyLight.intensity = 2.4;
        orangeRimLight.intensity = 2.0;
      }

      if (stateRef.current.wireframeMode) {
        componentData.wireframeMesh.visible = true;
      }

      let sceneIndex: 0 | 1 | 2 = 0;
      let screwStroke = 0;
      let mouldClosed = false;
      let barrelTemp = 240;
      let clampTonnage = 0;

      const targetCamPos = new THREE.Vector3();
      const targetLookAt = new THREE.Vector3();

      if (progress < 0.28) {
        // SCENE 1: RAW MATERIAL (HOPPER)
        sceneIndex = 0;
        const norm = progress / 0.28;

        targetCamPos.set(
          2.8 + Math.sin(time * 0.3 + stateRef.current.userRotationY) * 3.8,
          2.6 + stateRef.current.userRotationX * 2,
          5.2 + Math.cos(time * 0.3 + stateRef.current.userRotationY) * 0.8
        );
        targetLookAt.set(2.8, 1.8, 0);

        machineAssembly.movingPlatenGroup.position.x = 0;
        machineAssembly.screwGroup.position.x = 2.8;
        machineAssembly.heatingBands.forEach((band) => {
          (band.material as THREE.MeshStandardMaterial).emissiveIntensity = 0.2;
        });

        componentData.group.visible = false;
        (componentData.moltenMesh.material as THREE.MeshStandardMaterial).opacity = 0;

        barrelTemp = 240 + Math.round(norm * 15);
        clampTonnage = 15;
      } else if (progress < 0.65) {
        // SCENE 2: MOULDING CHAMBER (SCREW & CLAMP)
        sceneIndex = 1;
        const norm = (progress - 0.28) / (0.65 - 0.28);

        const camX = 1.0 - norm * 1.6;
        const camY = 1.1 - norm * 0.2 + stateRef.current.userRotationX * 1.5;
        const camZ = 4.2 - norm * 0.8 + stateRef.current.userRotationY * 1.5;

        targetCamPos.set(camX, camY, camZ);
        targetLookAt.set(-0.6, 0.3, 0);

        const glowIntensity = 0.4 + norm * 2.2;
        machineAssembly.heatingBands.forEach((band, idx) => {
          (band.material as THREE.MeshStandardMaterial).emissiveIntensity =
            glowIntensity + Math.sin(time * 6 + idx) * 0.35;
        });

        screwStroke = Math.min(1.0, norm * 1.4);
        machineAssembly.screwGroup.position.x = 2.8 - screwStroke * 1.1;

        let clampProgress = 0;
        if (norm < 0.4) {
          clampProgress = (norm / 0.4) * 0.15;
        } else if (norm < 0.72) {
          const slamFactor = (norm - 0.4) / 0.32;
          clampProgress = 0.15 + Math.pow(slamFactor, 2.5) * 0.85;
        } else {
          clampProgress = 1.0;
        }

        machineAssembly.movingPlatenGroup.position.x = clampProgress * 1.65;

        if (clampProgress > 0.95) {
          mouldClosed = true;
          clampTonnage = 180;
          if (!stateRef.current.lastMouldClosed) {
            stateRef.current.screenShake = 0.22;
          }
        } else {
          clampTonnage = Math.round(clampProgress * 150);
        }
        stateRef.current.lastMouldClosed = mouldClosed;

        componentData.group.visible = true;
        componentData.group.position.set(-0.15, 0.3, 0);
        componentData.group.rotation.set(0, 0, Math.PI / 2);
        componentData.group.scale.setScalar(0.9);

        if (norm > 0.58) {
          const fillNorm = (norm - 0.58) / 0.42;
          (componentData.moltenMesh.material as THREE.MeshStandardMaterial).opacity = Math.max(0, 1.0 - fillNorm * 0.9);
          componentData.componentMesh.visible = fillNorm > 0.3;
        } else {
          (componentData.moltenMesh.material as THREE.MeshStandardMaterial).opacity = 0;
          componentData.componentMesh.visible = false;
        }

        barrelTemp = 255 + Math.round(norm * 25);
      } else {
        // SCENE 3: DEMOULDING & QUALITY INSPECTION
        sceneIndex = 2;
        const norm = (progress - 0.65) / 0.35;

        targetCamPos.set(
          -0.5 + Math.sin(stateRef.current.userRotationY) * 3.2,
          0.8 + stateRef.current.userRotationX * 1.5,
          3.5 + Math.cos(stateRef.current.userRotationY) * 0.5
        );
        targetLookAt.set(-0.4, 0.4, 0);

        const openProgress = Math.max(0, 1.0 - norm * 1.8);
        machineAssembly.movingPlatenGroup.position.x = openProgress * 1.65;
        mouldClosed = false;
        clampTonnage = 0;

        const ejectorDist = Math.min(0.4, norm * 0.6);
        machineAssembly.ejectorPinsGroup.position.x = ejectorDist;

        componentData.group.visible = true;
        (componentData.moltenMesh.material as THREE.MeshStandardMaterial).opacity = 0;
        componentData.componentMesh.visible = true;

        const floatZ = Math.min(1.2, norm * 1.4);
        componentData.group.position.set(
          -0.4,
          0.4 + Math.sin(time * 1.8) * 0.08,
          floatZ
        );

        componentData.group.rotation.y = time * 0.8 + stateRef.current.userRotationY * 2;
        componentData.group.rotation.x = Math.sin(time * 0.6) * 0.15 + stateRef.current.userRotationX;
        componentData.group.rotation.z = Math.PI / 2 + Math.cos(time * 0.5) * 0.08;
        componentData.group.scale.setScalar(1.25);

        if (stateRef.current.explodedView) {
          componentData.group.scale.setScalar(1.4);
        }

        barrelTemp = 270;
      }

      const shakeX = (Math.random() - 0.5) * stateRef.current.screenShake;
      const shakeY = (Math.random() - 0.5) * stateRef.current.screenShake;

      camera.position.lerp(targetCamPos, 0.07);
      camera.position.x += shakeX;
      camera.position.y += shakeY;

      const currentLookAt = new THREE.Vector3();
      camera.getWorldDirection(currentLookAt);
      currentLookAt.multiplyScalar(5).add(camera.position);
      currentLookAt.lerp(targetLookAt, 0.08);
      camera.lookAt(currentLookAt);

      renderer.render(scene, camera);

      if (onTelemetryUpdate) {
        onTelemetryUpdate({
          sceneIndex,
          screwPosition: screwStroke,
          mouldClosed,
          barrelTemp,
          clampTonnage,
        });
      }
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      domElement.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      domElement.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);

      renderer.dispose();
      if (domElement.parentElement) {
        domElement.parentElement.removeChild(domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full overflow-hidden select-none cursor-grab active:cursor-grabbing ${className}`}
    />
  );
};
