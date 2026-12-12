'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useLoader, useThree } from '@react-three/fiber';
import { Float, Html, Sparkles } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, SRGBColorSpace, TextureLoader, Vector3 } from 'three';
import { getPlanetTexturePath } from '../lib/planetAssets.mjs';
import { getJourneyPoint } from '../lib/galaxyJourney.mjs';
import { createSpiralGalaxyData } from '../lib/galaxyVisuals.mjs';

const stops = [
  { id: 'home', label: 'ORIGIN', x: 2.8, y: 0.2, z: -5, size: 2.05, color: '#ff244d', glow: '#ff173f' },
  { id: 'about', label: 'ABOUT', x: -3.1, y: 1.3, z: -19, size: 1.15, color: '#7964ff', glow: '#765bff' },
  { id: 'experience', label: 'EXPERIENCE', x: 3.2, y: -1.1, z: -33, size: 1.45, color: '#d34b91', glow: '#f12c73' },
  { id: 'skills', label: 'SKILLS', x: -2.7, y: -1.4, z: -47, size: 1.25, color: '#5d9dff', glow: '#327eff' },
  { id: 'projects', label: 'PROJECTS', x: 2.8, y: 1.4, z: -61, size: 1.75, color: '#ff4a38', glow: '#ff2b36' },
  { id: 'education', label: 'EDUCATION', x: -3.2, y: 0.6, z: -76, size: 1.05, color: '#b18bff', glow: '#a46bff' },
  { id: 'contact', label: 'CONTACT', x: 2.4, y: -0.8, z: -91, size: 1.35, color: '#ffb35c', glow: '#ff8b38' },
];

function makeStarGeometry(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    const theta = 2 * Math.PI * Math.random();
    const phi = Math.acos(2 * Math.random() - 1);
    const r = radius * (0.25 + Math.random() * 0.75);
    positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = r * Math.cos(phi);
    positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    const tint = new Color().setHSL(0.62 + Math.random() * 0.22, 0.35, 0.62 + Math.random() * 0.3);
    colors[i * 3] = tint.r;
    colors[i * 3 + 1] = tint.g;
    colors[i * 3 + 2] = tint.b;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  geometry.setAttribute('color', new BufferAttribute(colors, 3));
  return geometry;
}

function Starfield() {
  const geometry = useMemo(() => makeStarGeometry(2600, 125), []);
  const ref = useRef<Group>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.003;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.025) * 0.025;
    }
  });
  return (
    <group ref={ref}>
      <points geometry={geometry}>
        <pointsMaterial size={0.105} vertexColors transparent opacity={0.92} sizeAttenuation blending={AdditiveBlending} depthWrite={false} />
      </points>
      <Sparkles count={180} scale={[42, 24, 112]} size={2.2} speed={0.18} opacity={0.52} color="#aebdff" />
    </group>
  );
}

function SpiralGalaxy({ position, rotation = 0, tint = '#b7a5ff', seed = 1 }: { position: [number, number, number]; rotation?: number; tint?: string; seed?: number }) {
  const group = useRef<Group>(null);
  const geometry = useMemo(() => {
    const data = createSpiralGalaxyData({ count: 4200, arms: 4, radius: 8.5, seed });
    const result = new BufferGeometry();
    result.setAttribute('position', new BufferAttribute(data.positions, 3));
    result.setAttribute('color', new BufferAttribute(data.colors, 3));
    return result;
  }, [seed]);
  useEffect(() => () => geometry.dispose(), [geometry]);
  const coreColor = useMemo(() => new Color(tint), [tint]);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.z += delta * 0.006;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.035 + seed) * 0.035;
    }
  });
  return (
    <group ref={group} position={position} rotation={[0.22, 0, rotation]}>
      <points geometry={geometry}>
        <pointsMaterial size={0.075} vertexColors transparent opacity={0.88} sizeAttenuation blending={AdditiveBlending} depthWrite={false} />
      </points>
      <mesh><sphereGeometry args={[0.42, 24, 24]} /><meshBasicMaterial color={coreColor} transparent opacity={0.24} blending={AdditiveBlending} depthWrite={false} /></mesh>
      <mesh scale={1.7}><sphereGeometry args={[0.42, 24, 24]} /><meshBasicMaterial color={coreColor} transparent opacity={0.075} blending={AdditiveBlending} depthWrite={false} /></mesh>
    </group>
  );
}

function Nebula({ position, color, scale, speed = 0.08 }: { position: [number, number, number]; color: string; scale: [number, number, number]; speed?: number }) {
  const ref = useRef<Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.z = Math.sin(state.clock.elapsedTime * speed) * 0.12;
      ref.current.rotation.y = Math.cos(state.clock.elapsedTime * speed * 0.7) * 0.1;
    }
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      <mesh><sphereGeometry args={[1, 24, 24]} /><meshBasicMaterial color={color} transparent opacity={0.055} depthWrite={false} /></mesh>
      <mesh scale={0.72}><sphereGeometry args={[1, 24, 24]} /><meshBasicMaterial color={color} transparent opacity={0.055} depthWrite={false} /></mesh>
    </group>
  );
}

function Planet({ stop, index }: { stop: (typeof stops)[number]; index: number }) {
  const group = useRef<Group>(null);
  const [hovered, setHovered] = useState(false);
  const targetScale = useMemo(() => new Vector3(1, 1, 1), []);
  const surface = useLoader(TextureLoader, getPlanetTexturePath(index));
  surface.colorSpace = SRGBColorSpace;
  surface.anisotropy = 8;

  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * (0.035 + index * 0.004);
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.09 + index) * 0.012;
    targetScale.setScalar(hovered ? 1.035 : 1);
    group.current.scale.lerp(targetScale, 0.06);
  });

  const navigate = () => window.dispatchEvent(new CustomEvent('galaxy:navigate', { detail: stop.id }));
  return (
    <group ref={group} position={[stop.x, stop.y, stop.z]} onClick={navigate} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <Float speed={0.28 + index * 0.025} rotationIntensity={0.025} floatIntensity={0.045}>
        <mesh castShadow receiveShadow>
          <sphereGeometry args={[stop.size, 128, 128]} />
          <meshStandardMaterial map={surface} roughness={0.96} metalness={0} />
        </mesh>
        <mesh scale={stop.size * 1.018}>
          <sphereGeometry args={[1, 96, 96]} />
          <shaderMaterial
            transparent
            blending={AdditiveBlending}
            side={2}
            depthWrite={false}
            uniforms={{ atmosphereColor: { value: new Color(index === 0 ? '#8bbdff' : '#a9b9d5') }, intensity: { value: hovered ? 0.24 : 0.16 } }}
            vertexShader={`varying vec3 vNormal; varying vec3 vViewPosition; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.0); vNormal = normalize(normalMatrix * normal); vViewPosition = -mvPosition.xyz; gl_Position = projectionMatrix * mvPosition; }`}
            fragmentShader={`uniform vec3 atmosphereColor; uniform float intensity; varying vec3 vNormal; varying vec3 vViewPosition; void main(){ vec3 viewDir = normalize(vViewPosition); float fresnel = pow(1.0 - max(dot(normalize(vNormal), viewDir), 0.0), 3.2); gl_FragColor = vec4(atmosphereColor, fresnel * intensity); }`}
          />
        </mesh>
        {index === 3 && (
          <mesh rotation={[Math.PI / 2.35, 0.12, 0.1]}>
            <ringGeometry args={[stop.size * 1.28, stop.size * 1.92, 160]} />
            <meshStandardMaterial color="#b9a98b" roughness={0.94} metalness={0} side={2} transparent opacity={0.62} />
          </mesh>
        )}
      </Float>
      <Html position={[0, stop.size + 0.62, 0]} center distanceFactor={11} occlude={false}><span className="planet-world-label">{stop.label}</span></Html>
    </group>
  );
}

function GalaxyDust() {
  return (
    <>
      <SpiralGalaxy position={[-7, 3, -25]} rotation={0.28} tint="#b8a4ff" seed={11} />
      <SpiralGalaxy position={[7, -3, -57]} rotation={-0.42} tint="#ff9bc4" seed={23} />
      <SpiralGalaxy position={[-6, 2, -86]} rotation={0.68} tint="#91baff" seed={37} />
      <Nebula position={[-10, 4, -20]} color="#6536b8" scale={[14, 5, 8]} />
      <Nebula position={[10, -5, -42]} color="#b51d59" scale={[12, 6, 9]} speed={0.06} />
      <Nebula position={[-9, 2, -69]} color="#1e5bba" scale={[15, 5, 9]} speed={0.05} />
      <Nebula position={[9, 3, -91]} color="#a73b50" scale={[13, 6, 8]} speed={0.07} />
      <mesh position={[0, 0, -50]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[22, 0.012, 4, 180]} /><meshBasicMaterial color="#8c75ff" transparent opacity={0.18} /></mesh>
    </>
  );
}

function FlightCamera() {
  const { camera } = useThree();
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const desired = useMemo(() => new Vector3(), []);
  const lookAt = useMemo(() => new Vector3(), []);
  useEffect(() => {
    const updateScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    };
    const updatePointer = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll);
    window.addEventListener('pointermove', updatePointer, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      window.removeEventListener('pointermove', updatePointer);
    };
  }, []);
  useFrame((_, delta) => {
    const p = progress.current;
    const routePoint = getJourneyPoint(p);
    const flightZ = 8 + routePoint.z;
    const driftX = Math.sin(p * Math.PI * 4.2) * 2.1;
    const driftY = Math.cos(p * Math.PI * 3.4) * 0.72;
    desired.set(driftX + pointer.current.x * 0.85, driftY - pointer.current.y * 0.45, flightZ);
    camera.position.lerp(desired, 1 - Math.exp(-delta * 2.6));
    lookAt.set(driftX * 0.38, driftY * 0.3, flightZ - 12);
    camera.lookAt(lookAt);
  });
  return null;
}


function ExplorerShip() {
  const { camera } = useThree();
  const ship = useRef<Group>(null);
  useFrame((state) => {
    if (!ship.current) return;
    ship.current.position.copy(camera.position);
    ship.current.quaternion.copy(camera.quaternion);
    ship.current.translateY(-1.62 + Math.sin(state.clock.elapsedTime * 0.8) * 0.025);
    ship.current.translateZ(-4.1);
    ship.current.rotateZ(Math.sin(state.clock.elapsedTime * 0.32) * 0.012);
  });
  return (
    <group ref={ship} scale={0.42}>
      <mesh rotation={[-Math.PI / 2, 0, 0]}><coneGeometry args={[0.42, 1.45, 7]} /><meshStandardMaterial color="#b8bdcb" metalness={0.82} roughness={0.28} emissive="#252b46" /></mesh>
      <mesh position={[0, -0.08, 0.36]}><boxGeometry args={[1.55, 0.12, 0.62]} /><meshStandardMaterial color="#747b90" metalness={0.72} roughness={0.32} /></mesh>
      <mesh position={[0, 0.1, -0.12]}><sphereGeometry args={[0.2, 18, 18]} /><meshBasicMaterial color="#ff526e" /></mesh>
      <mesh position={[-0.48, -0.04, 0.6]}><cylinderGeometry args={[0.075, 0.11, 0.45, 10]} /><meshBasicMaterial color="#ff244d" /></mesh>
      <mesh position={[0.48, -0.04, 0.6]}><cylinderGeometry args={[0.075, 0.11, 0.45, 10]} /><meshBasicMaterial color="#ff244d" /></mesh>
      <pointLight position={[0, -0.1, 0.9]} color="#ff244d" intensity={1.6} distance={3} />
    </group>
  );
}

function GalaxyWorld() {
  return (
    <>
      <color attach="background" args={['#03030a']} />
      <fog attach="fog" args={['#03030a', 32, 145]} />
      <ambientLight intensity={0.16} />
      <directionalLight position={[18, 12, 10]} intensity={3.4} color="#fff1df" />
      <directionalLight position={[-12, -5, -18]} intensity={0.22} color="#7187c8" />
      <Starfield /><GalaxyDust />
      {stops.map((stop, index) => <Planet key={stop.id} stop={stop} index={index} />)}
      <FlightCamera />
      <ExplorerShip />
      <EffectComposer multisampling={0}><Bloom intensity={0.8} luminanceThreshold={0.2} luminanceSmoothing={0.86} mipmapBlur /><Vignette eskil={false} offset={0.16} darkness={0.82} /></EffectComposer>
    </>
  );
}

export default function GalaxyScene() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  if (!ready) return <div className="galaxy-fallback" aria-hidden="true" />;
  return (
    <div className="galaxy-canvas" aria-hidden="true">
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 8], fov: 56, near: 0.1, far: 180 }} gl={{ alpha: false, antialias: true, powerPreference: 'high-performance' }} performance={{ min: 0.55 }}>
        <Suspense fallback={null}><GalaxyWorld /></Suspense>
      </Canvas>
    </div>
  );
}
