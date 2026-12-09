'use client';

import React, { Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Html, Sparkles } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import { AdditiveBlending, BufferAttribute, BufferGeometry, Color, Group, Vector3 } from 'three';
import { getJourneyPoint } from '../lib/galaxyJourney.mjs';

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
  useFrame((state, delta) => {
    if (!group.current) return;
    group.current.rotation.y += delta * (0.09 + index * 0.012);
    group.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.18 + index) * 0.06;
    targetScale.setScalar(hovered ? 1.09 : 1);
    group.current.scale.lerp(targetScale, 0.08);
  });
  const navigate = () => window.dispatchEvent(new CustomEvent('galaxy:navigate', { detail: stop.id }));
  return (
    <group ref={group} position={[stop.x, stop.y, stop.z]} onClick={navigate} onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
      <Float speed={0.6 + index * 0.08} rotationIntensity={0.12} floatIntensity={0.2}>
        <mesh castShadow><sphereGeometry args={[stop.size, 48, 48]} /><meshStandardMaterial color={stop.color} roughness={0.68} metalness={0.12} emissive={stop.glow} emissiveIntensity={hovered ? 1.2 : 0.48} /></mesh>
        <mesh scale={stop.size * 1.035}><sphereGeometry args={[1, 32, 32]} /><meshBasicMaterial color={stop.glow} transparent opacity={0.07} side={2} depthWrite={false} /></mesh>
        <mesh rotation={[Math.PI / 2.5, 0.2, index * 0.22]}><torusGeometry args={[stop.size * 1.48, stop.size * 0.018, 8, 100]} /><meshBasicMaterial color={stop.color} transparent opacity={hovered ? 0.8 : 0.34} /></mesh>
        <mesh rotation={[Math.PI / 2.5, 0.2, index * 0.22 + 0.3]}><torusGeometry args={[stop.size * 1.68, stop.size * 0.006, 6, 100]} /><meshBasicMaterial color="#dce4ff" transparent opacity={0.2} /></mesh>
      </Float>
      <pointLight color={stop.glow} intensity={hovered ? 5 : 2.1} distance={stop.size * 8} decay={2} />
      <Sparkles count={index === 0 ? 50 : 22} scale={stop.size * 2.7} size={2.1} speed={0.35} color={stop.color} />
      <Html position={[0, stop.size + 0.62, 0]} center distanceFactor={11} occlude={false}><span className="planet-world-label">{stop.label}</span></Html>
    </group>
  );
}

function GalaxyDust() {
  return (
    <>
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
      <ambientLight intensity={0.48} />
      <pointLight position={[0, 4, 8]} intensity={3.5} color="#ff496b" distance={34} />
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
