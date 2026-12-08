import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { ACCENT as ACC, INK as INKC, DIM } from '../theme';

const ACCENT = new THREE.Color(ACC);
const INK = new THREE.Color(INKC);

const SIZE = 2.6;
const GAP = 0.95;
const H = SIZE / 2;

// Il rig è ruotato di 45°: l'angolo (+x,+z) finisce a destra, (-x,-z) a sinistra.
const CALLOUTS = [
  { side: 1, from: [H, 0, H], to: [1.75, 0.35, 1.75] },
  { side: -1, from: [-H, 0, -H], to: [-2.05, 0.3, -2.05] },
  { side: 1, from: [H, 0, H], to: [1.75, -0.3, 1.75] },
  { side: -1, from: [-H, 0, -H], to: [-2.05, -0.35, -2.05] }
];

function Plate({ index, active, onHover, anchors }) {
  const group = useRef();
  const edgeMat = useRef();
  const fillMat = useRef();
  const y = (1.5 - index) * GAP;
  const isActive = active === index;

  const edges = useMemo(() => new THREE.EdgesGeometry(new THREE.BoxGeometry(SIZE, 0.14, SIZE)), []);
  const inner = useMemo(() => {
    const s = SIZE * (0.62 - index * 0.06);
    const t = s * 0.5;
    const sq = v => [
      [-v / 2, 0.08, -v / 2],
      [v / 2, 0.08, -v / 2],
      [v / 2, 0.08, v / 2],
      [-v / 2, 0.08, v / 2],
      [-v / 2, 0.08, -v / 2]
    ];
    return [sq(s), sq(t)];
  }, [index]);

  useFrame((state, dt) => {
    const k = 1 - Math.pow(0.001, dt);
    const targetY = y + (isActive ? 0.22 : 0) + Math.sin(state.clock.elapsedTime * 0.8 + index) * 0.03;
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, targetY, k);
    edgeMat.current.color.lerp(isActive ? ACCENT : INK, k);
    edgeMat.current.opacity = THREE.MathUtils.lerp(edgeMat.current.opacity, isActive ? 1 : 0.42, k);
    fillMat.current.opacity = THREE.MathUtils.lerp(fillMat.current.opacity, isActive ? 0.16 : 0.03, k);
  });

  const c = CALLOUTS[index];
  const tone = isActive ? ACC : DIM;
  return (
    <group ref={group} position={[0, y, 0]}>
      <mesh
        onPointerOver={e => {
          e.stopPropagation();
          onHover(index);
        }}
      >
        <boxGeometry args={[SIZE, 0.14, SIZE]} />
        <meshBasicMaterial ref={fillMat} color={ACCENT} transparent opacity={0.03} depthWrite={false} />
      </mesh>
      <lineSegments geometry={edges}>
        <lineBasicMaterial ref={edgeMat} color={INK} transparent opacity={0.42} />
      </lineSegments>
      <Line points={inner[0]} color={tone} lineWidth={1} />
      <Line points={inner[1]} color={DIM} lineWidth={1} transparent opacity={0.6} />
      <Line points={[c.from, c.to]} color={tone} lineWidth={1} dashed dashSize={0.06} gapSize={0.06} />
      <mesh position={c.to} ref={el => (anchors.current[index] = el)}>
        <sphereGeometry args={[0.045, 10, 10]} />
        <meshBasicMaterial color={isActive ? ACC : INKC} />
      </mesh>
    </group>
  );
}

function Scene({ count, active, onHover, labels }) {
  const rig = useRef();
  const anchors = useRef([]);
  const v = useMemo(() => new THREE.Vector3(), []);
  useFrame(state => {
    const { x, y } = state.pointer;
    const sway = Math.sin(state.clock.elapsedTime * 0.35) * 0.3;
    rig.current.rotation.y = THREE.MathUtils.lerp(rig.current.rotation.y, Math.PI / 4 + sway + x * 0.15, 0.05);
    rig.current.rotation.x = THREE.MathUtils.lerp(rig.current.rotation.x, y * 0.06, 0.05);
    // proietta le ancore 3D sulle etichette DOM
    const { width, height } = state.size;
    anchors.current.forEach((a, i) => {
      const el = labels.current[i];
      if (!a || !el) return;
      a.getWorldPosition(v).project(state.camera);
      el.style.transform = `translate3d(${((v.x + 1) / 2) * width}px, ${((1 - v.y) / 2) * height}px, 0)`;
    });
  });
  return (
    <group ref={rig} rotation={[0, Math.PI / 4, 0]}>
      {Array.from({ length: count }, (_, i) => (
        <Plate key={i} index={i} active={active} onHover={onHover} anchors={anchors} />
      ))}
      <Line
        points={[
          [0, 2.2, 0],
          [0, -2.2, 0]
        ]}
        color={ACC}
        lineWidth={1}
        dashed
        dashSize={0.1}
        gapSize={0.08}
        transparent
        opacity={0.5}
      />
    </group>
  );
}

export default function LayerStack({ layers, active, onHover }) {
  const labels = useRef([]);
  return (
    <div className="stack3d">
      <Canvas camera={{ position: [0, 5.2, 9.5], fov: 34 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
        <Scene count={layers.length} active={active} onHover={onHover} labels={labels} />
      </Canvas>
      <div className="stack3d__labels" aria-hidden>
        {layers.map((l, i) => (
          <div key={l.id} className="stack3d__pin" ref={el => (labels.current[i] = el)}>
            <div className={`callout ${CALLOUTS[i].side < 0 ? 'callout--left' : ''} ${active === i ? 'is-active' : ''}`}>
              <div className="callout__name">{l.name}</div>
              <div className="callout__meta">{l.meta}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
