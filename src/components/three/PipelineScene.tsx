"use client";

import * as THREE from "three";
import React, { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { viewState } from "./scrollStore";
import { CHAPTERS } from "@/lib/chapters";

/* ------------------------------------------------------------------ *
 * A data pipeline you fly through.
 *
 * One hexagonal "station" per page chapter, joined by a glowing tube that
 * packets of data travel along. The camera is driven by the scroll position:
 * it holds on each station while you read, then swoops to the next one.
 * ------------------------------------------------------------------ */

const COUNT = CHAPTERS.length;
const SPACING = 16;

/** Shared, mutable rig state so stations can react to where the camera is. */
const rig = { c: 0 };

const stationPos = (i: number) =>
  new THREE.Vector3(Math.sin(i * 1.25) * 3.2, Math.cos(i * 0.8) * 1.4, -i * SPACING);

const smooth01 = (x: number) => {
  const t = Math.min(1, Math.max(0, x));
  return t * t * (3 - 2 * t);
};
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));

/* ------------------------------------------------------------------ *
 * Drifting particle field (always surrounds the camera)
 * ------------------------------------------------------------------ */

const fieldVertex = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform vec3 uCam;
  attribute float aScale;
  attribute float aSpeed;
  varying float vDepth;
  varying float vScale;

  void main() {
    vec3 p = position;

    // Wrap in depth relative to the camera, so the volume travels with it
    // while still streaming past as the camera moves.
    float rel = mod(p.z - uCam.z + uTime * aSpeed * 0.35 + 30.0, 36.0) - 30.0;
    p.z = uCam.z + rel;
    p.xy += uCam.xy;

    p.x += sin(uTime * 0.25 + p.z * 0.35) * 0.22;
    p.y += cos(uTime * 0.2 + p.x * 0.4) * 0.18;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    vDepth = clamp(1.0 - (-mv.z - 1.0) / 30.0, 0.0, 1.0)
           * smoothstep(0.4, 2.5, -mv.z);
    vScale = aScale;

    gl_Position = projectionMatrix * mv;
    gl_PointSize = min(uSize * aScale * (9.0 / max(-mv.z, 0.6)), 46.0);
  }
`;

const fieldFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vDepth;
  varying float vScale;

  void main() {
    vec2 uv = gl_PointCoord - 0.5;
    float d = length(uv);
    if (d > 0.5) discard;
    float alpha = smoothstep(0.5, 0.05, d);
    vec3 color = mix(uColorA, uColorB, vScale);
    gl_FragColor = vec4(color, alpha * vDepth * uOpacity);
  }
`;

function ParticleField({
  count,
  colorA,
  colorB,
  opacity,
}: {
  count: number;
  colorA: string;
  colorB: string;
  opacity: number;
}) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const { camera } = useThree();

  const { positions, scales, speeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 2] = Math.random() * 36;
      scales[i] = 0.35 + Math.random() * 0.9;
      speeds[i] = 0.5 + Math.random() * 1.6;
    }
    return { positions, scales, speeds };
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uSize: { value: 24 },
      uOpacity: { value: opacity },
      uCam: { value: new THREE.Vector3() },
      uColorA: { value: new THREE.Color(colorA) },
      uColorB: { value: new THREE.Color(colorB) },
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [],
  );

  useFrame((_, delta) => {
    if (!material.current) return;
    const u = material.current.uniforms;
    u.uTime.value += Math.min(delta, 0.05);
    (u.uCam.value as THREE.Vector3).copy(camera.position);
    u.uOpacity.value = opacity;
  });

  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
        <bufferAttribute attach="attributes-aSpeed" args={[speeds, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={material}
        uniforms={uniforms}
        vertexShader={fieldVertex}
        fragmentShader={fieldFragment}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ *
 * Station: nested hexagon prisms + a wireframe core + orbiting nodes
 * ------------------------------------------------------------------ */

let glowTexture: THREE.CanvasTexture | null = null;
function getGlow() {
  if (glowTexture) return glowTexture;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(255,255,255,1)");
  grad.addColorStop(0.25, "rgba(255,255,255,0.32)");
  grad.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  glowTexture = new THREE.CanvasTexture(c);
  return glowTexture;
}

function Station({ index, color }: { index: number; color: string }) {
  const root = useRef<THREE.Group>(null);
  const spinners = useRef<(THREE.Group | null)[]>([]);
  const ringMats = useRef<(THREE.LineBasicMaterial | null)[]>([]);
  const glowMat = useRef<THREE.SpriteMaterial>(null);
  const fillMat = useRef<THREE.MeshBasicMaterial>(null);
  const core = useRef<THREE.Mesh>(null);
  const orbit = useRef<THREE.Group>(null);

  const pos = useMemo(() => stationPos(index), [index]);
  const rings = useMemo(
    () =>
      [2.2, 1.55, 0.95].map(
        (r, k) =>
          new THREE.EdgesGeometry(
            new THREE.CylinderGeometry(r, r, k === 0 ? 0.22 : 0.4, 6, 1, false),
          ),
      ),
    [],
  );
  const glow = useMemo(() => getGlow(), []);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const near = smooth01(1 - Math.min(1, Math.abs(rig.c - index) / 1.15));

    spinners.current.forEach((g, k) => {
      if (g) g.rotation.y += d * (0.22 + k * 0.2) * (k % 2 ? -1 : 1);
    });
    ringMats.current.forEach((m, k) => {
      if (m) m.opacity = 0.3 + near * (0.7 - k * 0.06);
    });
    if (glowMat.current) glowMat.current.opacity = 0.16 + near * 0.55;
    if (fillMat.current) fillMat.current.opacity = 0.03 + near * 0.1;
    if (core.current) {
      core.current.rotation.y += d * 0.5;
      core.current.rotation.x += d * 0.25;
      core.current.scale.setScalar(1 + near * 0.4);
    }
    if (orbit.current) orbit.current.rotation.y += d * (0.55 + index * 0.06);
    if (root.current) {
      root.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3 + index) * 0.25;
      root.current.scale.setScalar(0.9 + near * 0.18);
    }
  });

  return (
    <group ref={root} position={pos}>
      <group rotation={[Math.PI / 2 - 0.38, 0, 0.2]}>
        {rings.map((geo, k) => (
          <group
            key={k}
            ref={(el) => {
              spinners.current[k] = el;
            }}
          >
            <lineSegments geometry={geo}>
              <lineBasicMaterial
                ref={(el) => {
                  ringMats.current[k] = el;
                }}
                color={color}
                transparent
                opacity={0.3}
                depthWrite={false}
              />
            </lineSegments>
          </group>
        ))}
      </group>

      <group rotation={[-0.38, 0, 0.2]}>
        <mesh>
          <ringGeometry args={[1.55, 2.2, 6]} />
          <meshBasicMaterial
            ref={fillMat}
            color={color}
            transparent
            opacity={0.05}
            side={THREE.DoubleSide}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </mesh>
      </group>

      <mesh ref={core}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.9} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshBasicMaterial color="#fff4e6" />
      </mesh>

      <group ref={orbit} rotation={[0.5, 0, 0.3]}>
        {[0, 1, 2].map((k) => {
          const a = (k / 3) * Math.PI * 2;
          return (
            <mesh key={k} position={[Math.cos(a) * 2.95, 0, Math.sin(a) * 2.95]}>
              <icosahedronGeometry args={[k === 0 ? 0.13 : 0.08, 0]} />
              <meshBasicMaterial color={k === 0 ? "#fff4e6" : color} />
            </mesh>
          );
        })}
      </group>

      <sprite scale={[8, 8, 1]}>
        <spriteMaterial
          ref={glowMat}
          map={glow}
          color={color}
          transparent
          opacity={0.1}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          fog={false}
        />
      </sprite>
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * The tube between stations, and the data packets flowing through it
 * ------------------------------------------------------------------ */

function Pipe({ packets, tubeColor }: { packets: number; tubeColor: string }) {
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { curve, geometry } = useMemo(() => {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i < COUNT; i++) {
      const s = stationPos(i);
      pts.push(s);
      if (i < COUNT - 1) {
        const n = stationPos(i + 1);
        const mid = s.clone().lerp(n, 0.5);
        mid.x += Math.sin(i * 2.1) * 3.0;
        mid.y += Math.cos(i * 1.7) * 1.6;
        pts.push(mid);
      }
    }
    const curve = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    const geometry = new THREE.TubeGeometry(curve, 520, 0.024, 5, false);
    return { curve, geometry };
  }, []);

  const length = useMemo(() => curve.getLength(), [curve]);

  useFrame((state) => {
    if (!mesh.current) return;
    const t = state.clock.elapsedTime;
    for (let i = 0; i < packets; i++) {
      const u = (i / packets + (t * 3.2) / length) % 1;
      curve.getPointAt(u, dummy.position);
      dummy.scale.setScalar(0.85 + Math.sin(t * 3 + i) * 0.25);
      dummy.updateMatrix();
      mesh.current.setMatrixAt(i, dummy.matrix);
    }
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <mesh geometry={geometry}>
        <meshBasicMaterial color={tubeColor} transparent opacity={0.55} depthWrite={false} />
      </mesh>
      <instancedMesh ref={mesh} args={[undefined, undefined, packets]} frustumCulled={false}>
        <icosahedronGeometry args={[0.11, 0]} />
        <meshBasicMaterial color="#ffb224" />
      </instancedMesh>
    </group>
  );
}

/* ------------------------------------------------------------------ *
 * Camera rig
 *
 * One camera "keyframe" per chapter, offset so the station sits on the right
 * of the screen on desktop (text lives on the left) and behind the headline on
 * a phone. Between keyframes the camera follows a smooth spline. It also:
 *   - dollies in from far away when the page first loads,
 *   - banks and widens the lens slightly when you scroll fast,
 *   - leans toward the cursor.
 * ------------------------------------------------------------------ */

const YAWS = [0, -0.4, 0.34, -0.3, 0.4, -0.34, 0.3, 0];

function CameraRig() {
  const { camera, size } = useThree();
  const narrow = size.width / size.height < 1.05;

  const { posCurve, tgtCurve } = useMemo(() => {
    const cams: THREE.Vector3[] = [];
    const tgts: THREE.Vector3[] = [];
    const lateral = narrow ? 0 : -3.4;
    const dist = narrow ? 13 : 9.5;
    const lift = narrow ? 1.6 : 0;

    for (let i = 0; i < COUNT; i++) {
      const s = stationPos(i);
      const q = new THREE.Quaternion().setFromAxisAngle(
        new THREE.Vector3(0, 1, 0),
        YAWS[i % YAWS.length],
      );
      cams.push(s.clone().add(new THREE.Vector3(lateral, 0.7, dist).applyQuaternion(q)));
      tgts.push(s.clone().add(new THREE.Vector3(lateral, lift, 0).applyQuaternion(q)));
    }
    return {
      posCurve: new THREE.CatmullRomCurve3(cams, false, "centripetal"),
      tgtCurve: new THREE.CatmullRomCurve3(tgts, false, "centripetal"),
    };
  }, [narrow]);

  const state = useRef({
    c: 0,
    px: 0,
    py: 0,
    roll: 0,
    fov: 55,
    t0: -1,
  });
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpTgt = useMemo(() => new THREE.Vector3(), []);

  useFrame((s, delta) => {
    const d = Math.min(delta, 0.05);
    const r = state.current;
    if (r.t0 < 0) r.t0 = s.clock.elapsedTime;

    // Damped chapter position: the camera trails the scroll a little.
    r.c += (viewState.chapter - r.c) * (1 - Math.exp(-d * 3.4));
    rig.c = r.c;

    // Hold on a station for the first part of each chapter, then fly on.
    const i = Math.min(COUNT - 1, Math.floor(r.c));
    const f = r.c - i;
    const eased = i + smooth01((f - 0.18) / 0.64);
    const t = Math.min(1, eased / (COUNT - 1));

    posCurve.getPoint(t, tmpPos);
    tgtCurve.getPoint(t, tmpTgt);

    // Intro dolly: start far back, glide in.
    const intro = easeOutExpo(Math.min(1, Math.max(0, (s.clock.elapsedTime - r.t0 - 0.3) / 2.8)));
    tmpPos.z += (1 - intro) * 16;
    tmpPos.y += (1 - intro) * 2.5;

    // Cursor parallax + slow breathing so it is never perfectly still.
    r.px += (viewState.pointerX - r.px) * 0.05;
    r.py += (viewState.pointerY - r.py) * 0.05;
    const tt = s.clock.elapsedTime;
    tmpPos.x += r.px * 0.6 + Math.sin(tt * 0.31) * 0.12;
    tmpPos.y += -r.py * 0.4 + Math.cos(tt * 0.27) * 0.1;

    camera.position.copy(tmpPos);
    camera.lookAt(tmpTgt);

    // Bank into fast scrolls, and widen the lens.
    const v = viewState.velocity;
    r.roll += (-v * 0.0016 - r.roll) * 0.08;
    camera.rotateZ(r.roll + Math.sin(eased * 1.7) * 0.025);

    const targetFov = 55 + Math.min(Math.abs(v), 50) * 0.22;
    r.fov += (targetFov - r.fov) * 0.08;
    const cam = camera as THREE.PerspectiveCamera;
    if (Math.abs(cam.fov - r.fov) > 0.01) {
      cam.fov = r.fov;
      cam.updateProjectionMatrix();
    }
  });

  return null;
}

/* ------------------------------------------------------------------ */

export default function PipelineScene({
  isDark,
  quality = "high",
}: {
  isDark: boolean;
  quality?: "high" | "low";
}) {
  const low = quality === "low";

  const colorA = isDark ? "#ff5a1f" : "#e04a12";
  const colorB = isDark ? "#ffb224" : "#b45309";
  const tubeColor = isDark ? "#a8a29e" : "#a8a29e";

  return (
    <Canvas
      className="!absolute inset-0"
      dpr={low ? [1, 1.25] : [1, 1.75]}
      gl={{ antialias: !low, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [-3.4, 2.1, 9.5], fov: 55, near: 0.1, far: 80 }}
    >
      <fog attach="fog" args={["#0b0a09", 14, 46]} />
      <CameraRig />
      <ParticleField
        count={low ? 900 : 2600}
        colorA={colorA}
        colorB={colorB}
        opacity={isDark ? 0.6 : 0.4}
      />
      <Pipe packets={low ? 28 : 64} tubeColor={tubeColor} />
      {CHAPTERS.map((c, i) => (
        <Station key={c.id} index={i} color={c.accent} />
      ))}
    </Canvas>
  );
}
