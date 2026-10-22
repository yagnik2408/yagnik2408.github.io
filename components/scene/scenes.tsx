"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import type { Visual } from "@/constants/projects";

const GOLD = "#d6c39c";
const IVORY = "#f5f3ee";

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function shellPoints(count: number, rMin: number, rMax: number, seed: number) {
  const r = rng(seed);
  const arr = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const u = r() * 2 - 1;
    const th = r() * Math.PI * 2;
    const rad = rMin + r() * (rMax - rMin);
    const s = Math.sqrt(1 - u * u);
    arr[i * 3] = rad * s * Math.cos(th);
    arr[i * 3 + 1] = rad * u;
    arr[i * 3 + 2] = rad * s * Math.sin(th);
  }
  return arr;
}

function PointCloud({ positions, size = 0.025, color = GOLD, opacity = 0.9 }: { positions: Float32Array; size?: number; color?: string; opacity?: number }) {
  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={size} color={color} transparent opacity={opacity} sizeAttenuation depthWrite={false} />
    </points>
  );
}

/** Pointer + scroll rig shared by every scene. Pointer motion is skipped on touch. */
function Rig({ children, scroll = false }: { children: React.ReactNode; scroll?: boolean }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    const g = ref.current;
    if (!g) return;
    const fine = typeof window !== "undefined" && window.matchMedia("(pointer: fine)").matches;
    const px = fine ? state.pointer.x : 0;
    const py = fine ? state.pointer.y : 0;
    const sy = scroll && typeof window !== "undefined" ? Math.min(window.scrollY, 900) : 0;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, px * 0.35 + sy * 0.0011, 3, dt);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -py * 0.22, 3, dt);
    g.position.y = THREE.MathUtils.damp(g.position.y, sy * 0.0012, 3, dt);
  });
  return <group ref={ref}>{children}</group>;
}

function Rings({ radii, tube = 0.008 }: { radii: number[]; tube?: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([]);
  useFrame((_, dt) => {
    refs.current.forEach((m, i) => {
      if (!m) return;
      m.rotation.z += dt * (0.12 + i * 0.06) * (i % 2 ? -1 : 1);
    });
  });
  return (
    <>
      {radii.map((r, i) => (
        <mesh
          key={r}
          ref={(m) => { refs.current[i] = m; }}
          rotation={[Math.PI / 2.4 + i * 0.5, i * 0.7, 0]}
        >
          <torusGeometry args={[r, tube, 12, 160]} />
          <meshStandardMaterial color={GOLD} metalness={1} roughness={0.25} emissive={GOLD} emissiveIntensity={0.25} />
        </mesh>
      ))}
    </>
  );
}

function HeroObject() {
  const light = typeof window !== "undefined" && window.innerWidth < 768;
  const core = useRef<THREE.Mesh>(null);
  const dust = useMemo(() => shellPoints(650, 2.1, 3.5, 7), []);
  const dustRef = useRef<THREE.Group>(null);
  useFrame((_, dt) => {
    if (core.current) { core.current.rotation.y += dt * 0.25; core.current.rotation.x += dt * 0.1; }
    if (dustRef.current) dustRef.current.rotation.y += dt * 0.03;
  });
  return (
    <Rig scroll>
      <mesh>
        <sphereGeometry args={[1.35, 64, 64]} />
        {light ? (
          // Cheaper glass for phones and small screens: no transmission pass
          <meshPhysicalMaterial color="#d9d2c0" metalness={0.1} roughness={0.08} transparent opacity={0.38} clearcoat={1} envMapIntensity={1.8} />
        ) : (
          <meshPhysicalMaterial
            transmission={1}
            thickness={0.7}
            roughness={0.03}
            ior={1.3}
            color="#ffffff"
            attenuationColor={GOLD}
            attenuationDistance={9}
            clearcoat={1}
            envMapIntensity={1.5}
          />
        )}
      </mesh>
      <mesh ref={core}>
        <icosahedronGeometry args={[0.5, 1]} />
        <meshBasicMaterial color={GOLD} wireframe transparent opacity={0.85} />
      </mesh>
      <Rings radii={[1.9, 2.45, 3.0]} />
      <group ref={dustRef}>
        <PointCloud positions={dust} />
      </group>
    </Rig>
  );
}

function Roster() {
  const ref = useRef<THREE.InstancedMesh>(null);
  const cols = 14, rows = 7;
  const dummy = useMemo(() => new THREE.Object3D(), []);
  useFrame((s) => {
    const m = ref.current; if (!m) return;
    let i = 0;
    for (let x = 0; x < cols; x++) for (let z = 0; z < rows; z++) {
      const h = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(s.clock.elapsedTime * 0.9 + x * 0.55 + z * 0.9));
      dummy.position.set((x - cols / 2 + 0.5) * 0.36, h / 2 - 0.4, (z - rows / 2 + 0.5) * 0.5);
      dummy.scale.set(0.26, h, 0.36);
      dummy.updateMatrix();
      m.setMatrixAt(i++, dummy.matrix);
    }
    m.instanceMatrix.needsUpdate = true;
  });
  return (
    <Rig>
      <group rotation={[0.5, -0.6, 0]}>
        <instancedMesh ref={ref} args={[undefined, undefined, cols * rows]}>
          <boxGeometry />
          <meshPhysicalMaterial color={GOLD} metalness={0.9} roughness={0.28} clearcoat={0.6} />
        </instancedMesh>
      </group>
    </Rig>
  );
}

function Network() {
  const { nodes, lines } = useMemo(() => {
    const n = shellPoints(48, 1.7, 2.1, 11);
    const seg: number[] = [];
    for (let a = 0; a < 48; a++) for (let b = a + 1; b < 48; b++) {
      const dx = n[a*3]-n[b*3], dy = n[a*3+1]-n[b*3+1], dz = n[a*3+2]-n[b*3+2];
      if (dx*dx+dy*dy+dz*dz < 1.5) seg.push(n[a*3],n[a*3+1],n[a*3+2],n[b*3],n[b*3+1],n[b*3+2]);
    }
    return { nodes: n, lines: new Float32Array(seg) };
  }, []);
  const grp = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (grp.current) grp.current.rotation.y += dt * 0.18; });
  return (
    <Rig>
      <group ref={grp}>
        <lineSegments>
          <bufferGeometry><bufferAttribute attach="attributes-position" args={[lines, 3]} /></bufferGeometry>
          <lineBasicMaterial color={GOLD} transparent opacity={0.35} />
        </lineSegments>
        <PointCloud positions={nodes} size={0.12} color={IVORY} opacity={1} />
        <mesh><icosahedronGeometry args={[0.55, 2]} /><meshPhysicalMaterial color={GOLD} metalness={1} roughness={0.2} /></mesh>
      </group>
    </Rig>
  );
}

function Knot() {
  const m = useRef<THREE.Mesh>(null);
  const dust = useMemo(() => shellPoints(260, 2, 2.8, 5), []);
  useFrame((_, dt) => { if (m.current) { m.current.rotation.x += dt * 0.15; m.current.rotation.y += dt * 0.22; } });
  return (
    <Rig>
      <mesh ref={m}>
        <torusKnotGeometry args={[1, 0.32, 240, 28, 2, 3]} />
        <meshPhysicalMaterial color="#e9dfc8" metalness={0.95} roughness={0.18} clearcoat={1} envMapIntensity={1.6} />
      </mesh>
      <PointCloud positions={dust} />
    </Rig>
  );
}

function Clusters() {
  const { pos, col } = useMemo(() => {
    const r = rng(23); const N = 540;
    const p = new Float32Array(N * 3), c = new Float32Array(N * 3);
    const centers = [[-1.2, .3, 0], [1.1, .8, .4], [.1, -1.1, -.3]];
    const tints = [new THREE.Color(GOLD), new THREE.Color(IVORY), new THREE.Color("#a7a7a7")];
    for (let i = 0; i < N; i++) {
      const k = i % 3;
      for (let a = 0; a < 3; a++) p[i*3+a] = centers[k][a] + (r()+r()+r()-1.5) * 0.9;
      c[i*3] = tints[k].r; c[i*3+1] = tints[k].g; c[i*3+2] = tints[k].b;
    }
    return { pos: p, col: c };
  }, []);
  const g = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (g.current) g.current.rotation.y += dt * 0.2; });
  return (
    <Rig>
      <group ref={g}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[pos, 3]} />
            <bufferAttribute attach="attributes-color" args={[col, 3]} />
          </bufferGeometry>
          <pointsMaterial size={0.07} vertexColors transparent opacity={0.95} depthWrite={false} />
        </points>
      </group>
    </Rig>
  );
}

function Faces() {
  const scan = useRef<THREE.Mesh>(null);
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((s, dt) => {
    if (mesh.current) mesh.current.rotation.y += dt * 0.25;
    if (scan.current) scan.current.position.y = Math.sin(s.clock.elapsedTime * 1.1) * 1.4;
  });
  return (
    <Rig>
      <mesh ref={mesh} scale={[0.85, 1.1, 0.9]}>
        <icosahedronGeometry args={[1.3, 3]} />
        <meshBasicMaterial color={GOLD} wireframe transparent opacity={0.55} />
      </mesh>
      <mesh ref={scan} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.45, 1.5, 96]} />
        <meshBasicMaterial color={IVORY} transparent opacity={0.7} side={THREE.DoubleSide} />
      </mesh>
    </Rig>
  );
}

function Gyro() {
  return (
    <Rig>
      <mesh><sphereGeometry args={[0.45, 48, 48]} /><meshPhysicalMaterial color={GOLD} metalness={1} roughness={0.15} clearcoat={1} /></mesh>
      <Rings radii={[1.0, 1.5, 2.0]} tube={0.015} />
    </Rig>
  );
}

export interface SceneProps {
  kind: "hero" | Visual;
  active?: boolean;
  onReady?: () => void;
}

export default function Scene({ kind, active = true, onReady }: SceneProps) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, kind === "hero" ? 7 : 6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      onCreated={() => onReady?.()}
      aria-hidden
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 4, 5]} intensity={1.2} color="#fff3dc" />
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={5} position={[0, 5, -4]} scale={[12, 4, 1]} color="#fff6e5" />
        <Lightformer form="rect" intensity={3} position={[-6, 0, 2]} scale={[2, 8, 1]} color={GOLD} />
        <Lightformer form="ring" intensity={4} position={[5, 1, -2]} scale={4} color="#ffffff" />
        <Lightformer form="rect" intensity={1.5} position={[0, -5, 3]} scale={[10, 2, 1]} color="#8a8f99" />
      </Environment>
      {kind === "hero" && <HeroObject />}
      {kind === "grid" && <Roster />}
      {kind === "network" && <Network />}
      {kind === "torus" && <Knot />}
      {kind === "scatter" && <Clusters />}
      {kind === "faces" && <Faces />}
      {kind === "rings" && <Gyro />}
    </Canvas>
  );
}
