import { useMemo } from 'react';
import { Line, Html } from '@react-three/drei';
import { useAppStore } from '../../store/useAppStore';
import { calculateOptics } from '../../data/opticsPresets';

const LENS_Z = 3.65;
const CORNEA_Z = 2.18;
const EYE_LENS_Z = 1.06;
const RETINA_Z = -1.78;
const SOURCE_Z = 6.0;

/**
 * Real-time 3D Optical Ray-Tracing & Virtual Trial Lens visualizer.
 */
export function OpticsRays() {
  const mode = useAppStore((s) => s.mode);
  const refractiveCondition = useAppStore((s) => s.refractiveCondition);
  const lensType = useAppStore((s) => s.lensType);
  const diopter = useAppStore((s) => s.diopter);

  const optics = useMemo(
    () => calculateOptics(refractiveCondition, lensType, diopter),
    [refractiveCondition, lensType, diopter]
  );

  if (mode !== 'optics') return null;

  const isFocused = Math.abs(optics.residualErrorD) <= 0.25 && optics.focusStatus === 'Exact Retinal Focus';
  const rayColor = isFocused ? '#4ade80' : '#38bdf8';

  // Build 6 rays around the optical axis (top, bottom, mid-top, mid-bottom, left, right)
  const rayOffsets: [number, number][] = [
    [0, 0.42],
    [0, 0.22],
    [0, 0],
    [0, -0.22],
    [0, -0.42],
    [0.32, 0],
    [-0.32, 0],
  ];

  // How much the trial lens diverges (-) or converges (+) rays before hitting the cornea
  const effectiveLensPower =
    lensType === 'none'
      ? 0
      : lensType === 'concave'
        ? -Math.abs(diopter)
        : lensType === 'convex'
          ? Math.abs(diopter)
          : diopter;

  const lensDeflection = effectiveLensPower * -0.025; // negative power diverges outward (+)

  const rays = rayOffsets.map(([ox, oy], idx) => {
    const isHorizontalMeridian = Math.abs(ox) > Math.abs(oy);
    const targetFocalZ = isHorizontalMeridian ? optics.secondaryFocalZ : optics.focalZ;

    // Height at trial lens
    const lx = ox;
    const ly = oy;

    // Height at cornea after trial lens deflection
    const cx = ox * (1 + lensDeflection * (isHorizontalMeridian ? 1 : 0.6));
    const cy = oy * (1 + lensDeflection);

    // Height at crystalline lens (slight corneal convergence)
    const ex = cx * 0.78;
    const ey = cy * 0.78;

    // Continue ray from crystalline lens through focal point to retina (or beyond if myopic)
    const dzToFocus = targetFocalZ - EYE_LENS_Z; // negative
    const dzToRetina = RETINA_Z - EYE_LENS_Z; // negative

    const points: [number, number, number][] = [
      [ox, oy, SOURCE_Z],
      [lx, ly, LENS_Z],
      [cx, cy, CORNEA_Z],
      [ex, ey, EYE_LENS_Z],
    ];

    if (targetFocalZ > RETINA_Z) {
      // Focuses IN FRONT of retina (Myopia): hits focal point, then crosses & diverges onto retina
      const tRetina = dzToRetina / dzToFocus; // > 1
      const rx = ex * (1 - tRetina);
      const ry = ey * (1 - tRetina);
      points.push([0, 0, targetFocalZ]);
      points.push([rx, ry, RETINA_Z]);
    } else {
      // Focuses ON or BEHIND retina (Emmetropia / Hyperopia)
      const tRetina = dzToRetina / dzToFocus; // <= 1
      const rx = ex * (1 - tRetina);
      const ry = ey * (1 - tRetina);
      points.push([rx, ry, RETINA_Z]);
      if (targetFocalZ < RETINA_Z - 0.05) {
        points.push([0, 0, targetFocalZ]);
      }
    }

    return { idx, points, isDashed: targetFocalZ < RETINA_Z - 0.05 };
  });

  // Retinal blur radius visual
  const blurRadius = Math.min(0.45, Math.abs(optics.focalZ - RETINA_Z) * 0.24);

  return (
    <group>
      {/* VIRTUAL TRIAL LENS IN FRONT OF EYE */}
      {lensType !== 'none' && (
        <group position={[0, 0, LENS_Z]}>
          {/* Trial Lens Rim */}
          <mesh>
            <torusGeometry args={[0.92, 0.045, 16, 48]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.85} roughness={0.2} />
          </mesh>

          {/* Trial Lens Glass Body */}
          <mesh scale={lensType === 'convex' ? [1, 1, 0.28] : lensType === 'concave' ? [1, 1, 0.12] : [0.85, 1, 0.22]}>
            <sphereGeometry args={[0.88, 32, 24]} />
            <meshPhysicalMaterial
              color={
                lensType === 'concave'
                  ? '#38bdf8'
                  : lensType === 'convex'
                    ? '#34d399'
                    : '#a78bfa'
              }
              transparent
              opacity={0.32}
              roughness={0.05}
              ior={1.52}
              clearcoat={1}
            />
          </mesh>

          <Html position={[0, 1.15, 0]} center distanceFactor={9}>
            <div className="px-2.5 py-1 rounded-md bg-slate-950/90 border border-cyan-500/40 text-[11px] font-mono text-cyan-300 whitespace-nowrap shadow-lg">
              {lensType === 'concave' ? 'Concave (−)' : lensType === 'convex' ? 'Convex (+)' : 'Cylindrical'}{' '}
              {diopter > 0 ? `+${diopter.toFixed(2)}` : diopter.toFixed(2)} D
            </div>
          </Html>
        </group>
      )}

      {/* 3D LIGHT RAYS */}
      {rays.map((ray) => (
        <Line
          key={ray.idx}
          points={ray.points}
          color={rayColor}
          lineWidth={ray.idx === 2 ? 1.5 : 2.2}
          transparent
          opacity={ray.idx === 2 ? 0.55 : 0.9}
        />
      ))}

      {/* FOCAL POINT MARKER */}
      <mesh position={[0, 0, optics.focalZ]}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshBasicMaterial color={isFocused ? '#4ade80' : '#f59e0b'} />
      </mesh>

      <Html position={[0, -0.35, optics.focalZ]} center distanceFactor={9}>
        <div
          className={`px-2 py-0.5 rounded text-[10px] font-semibold whitespace-nowrap border ${
            isFocused
              ? 'bg-emerald-950/90 text-emerald-300 border-emerald-500/50'
              : 'bg-amber-950/90 text-amber-300 border-amber-500/50'
          }`}
        >
          {isFocused ? 'Focal Point (Fovea)' : 'Focal Point'}
        </div>
      </Html>

      {/* RETINAL BLUR CIRCLE INDICATOR */}
      {!isFocused && blurRadius > 0.04 && (
        <mesh position={[0, 0, RETINA_Z + 0.02]}>
          <ringGeometry args={[0.02, blurRadius, 32]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={0.35} />
        </mesh>
      )}
    </group>
  );
}
