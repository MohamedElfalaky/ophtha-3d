import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { useAppStore } from '../../store/useAppStore';
import { ANATOMY_PARTS } from '../../data/anatomyData';
import { PATHOLOGIES } from '../../data/pathologyData';
import {
  createIrisTexture,
  createRetinaTexture,
  createScleraTexture,
} from '../../utils/proceduralTextures';

/**
 * Multi-layered, medically accurate 3D Human Eye assembly.
 * Coordinate system:
 * - Globe center: (0, 0, 0)
 * - Anterior pole (Cornea apex): +Z (z ≈ +2.35)
 * - Posterior pole (Macula/Fovea): -Z (z ≈ -1.83)
 * - Optic Nerve exit: (-0.45, -0.05, -2.1)
 */
export function EyeModel() {
  const mode = useAppStore((s) => s.mode);
  const selectedPartId = useAppStore((s) => s.selectedPartId);
  const hoveredPartId = useAppStore((s) => s.hoveredPartId);
  const cutaway = useAppStore((s) => s.cutaway);
  const exploded = useAppStore((s) => s.exploded);
  const showLabels = useAppStore((s) => s.showLabels);
  const activeDiseaseId = useAppStore((s) => s.activeDiseaseId);

  const setSelectedPartId = useAppStore((s) => s.setSelectedPartId);
  const setHoveredPartId = useAppStore((s) => s.setHoveredPartId);

  const activeDisease = useMemo(
    () => PATHOLOGIES.find((p) => p.id === activeDiseaseId) ?? null,
    [activeDiseaseId]
  );

  // Procedural medical textures
  const irisTex = useMemo(() => createIrisTexture(), []);
  const scleraTex = useMemo(() => createScleraTexture(), []);
  const retinaNormalTex = useMemo(() => createRetinaTexture('normal'), []);
  const retinaDiabeticTex = useMemo(() => createRetinaTexture('diabetic'), []);
  const retinaAmdTex = useMemo(() => createRetinaTexture('amd'), []);

  const currentRetinaTex = useMemo(() => {
    if (mode === 'pathology' && activeDisease?.id === 'diabetic-retinopathy') return retinaDiabeticTex;
    if (mode === 'pathology' && activeDisease?.id === 'amd') return retinaAmdTex;
    return retinaNormalTex;
  }, [mode, activeDisease, retinaNormalTex, retinaDiabeticTex, retinaAmdTex]);

  // Helper to check if a part is highlighted (selected, hovered, or affected by active disease)
  const isPartActive = (id: string) => {
    if (mode === 'pathology' && activeDisease) {
      return activeDisease.affectedParts.includes(id);
    }
    return selectedPartId === id || hoveredPartId === id;
  };

  const getEmissive = (id: string, defaultColor = '#000000') => {
    if (mode === 'pathology' && activeDisease?.affectedParts.includes(id)) {
      return activeDisease.highlightColor;
    }
    if (selectedPartId === id) return '#38bdf8';
    if (hoveredPartId === id) return '#0ea5e9';
    return defaultColor;
  };

  const getEmissiveIntensity = (id: string) => {
    if (mode === 'pathology' && activeDisease?.affectedParts.includes(id)) return 0.42;
    if (selectedPartId === id) return 0.38;
    if (hoveredPartId === id) return 0.22;
    return 0;
  };

  // Click handler for any anatomical mesh
  const handleSelect = (id: string) => (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    if (mode === 'optics') return;
    setSelectedPartId(selectedPartId === id ? null : id);
  };

  const handlePointerOver = (id: string) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'pointer';
    setHoveredPartId(id);
  };

  const handlePointerOut = (id: string) => (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    document.body.style.cursor = 'auto';
    if (hoveredPartId === id) {
      setHoveredPartId(null);
    }
  };

  // Hovering off the eye only clears hover highlight — NEVER snaps camera back
  const handleEyeLeave = () => {
    document.body.style.cursor = 'auto';
    setHoveredPartId(null);
  };

  // Subtle pulse animation for pathology highlights
  const pulseRef = useRef(0);
  const opticDiscRef = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    pulseRef.current += delta * 2.5;
    if (opticDiscRef.current && mode === 'pathology' && activeDisease?.affectedParts.includes('optic-nerve')) {
      const mat = opticDiscRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.45 + Math.sin(pulseRef.current) * 0.2;
    }
  });

  // Cutaway & Exploded offsets
  const phiStart = cutaway ? Math.PI * 0.5 : 0;
  const phiLength = cutaway ? Math.PI : Math.PI * 2;
  const exp = exploded ? 0.55 : 0;

  // Pathology-specific morphological & material states
  const isCataract = mode === 'pathology' && activeDisease?.id === 'cataract';
  const isKeratoconus = mode === 'pathology' && activeDisease?.id === 'keratoconus';
  const isUveitis = mode === 'pathology' && activeDisease?.id === 'uveitis';
  const isRetinalDetachment = mode === 'pathology' && activeDisease?.id === 'retinal-detachment';
  const isGlaucoma = mode === 'pathology' && activeDisease?.id === 'glaucoma';

  // Zonular fiber angles
  const zonuleAngles = useMemo(
    () => Array.from({ length: 24 }, (_, i) => (i / 24) * Math.PI * 2),
    []
  );

  return (
    <group onPointerLeave={handleEyeLeave}>
      {/* 1. SCLERA (Outer Fibrous Coat, leaving anterior opening for Cornea) */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        onClick={handleSelect('sclera')}
        onPointerOver={handlePointerOver('sclera')}
        onPointerOut={handlePointerOut('sclera')}
      >
        <sphereGeometry args={[2.0, 64, 48, phiStart, phiLength, 0.56, Math.PI - 0.56]} />
        <meshStandardMaterial
          map={scleraTex}
          color={isUveitis ? '#ffe4e6' : '#f8fafc'}
          roughness={0.35}
          metalness={0.02}
          side={THREE.DoubleSide}
          emissive={getEmissive('sclera')}
          emissiveIntensity={getEmissiveIntensity('sclera')}
        />
      </mesh>

      {/* 2. CHOROID (Vascular Middle Uveal Layer) */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        onClick={handleSelect('choroid')}
        onPointerOver={handlePointerOver('choroid')}
        onPointerOut={handlePointerOut('choroid')}
      >
        <sphereGeometry args={[1.91, 56, 42, phiStart, phiLength, 0.58, Math.PI - 0.58]} />
        <meshStandardMaterial
          color="#6b1420"
          roughness={0.55}
          side={THREE.DoubleSide}
          emissive={getEmissive('choroid')}
          emissiveIntensity={getEmissiveIntensity('choroid')}
        />
      </mesh>

      {/* 3. RETINA (Inner Neurosensory Layer with Fundus Vasculature) */}
      <mesh
        rotation={[Math.PI / 2, 0, 0]}
        onClick={handleSelect('retina')}
        onPointerOver={handlePointerOver('retina')}
        onPointerOut={handlePointerOut('retina')}
      >
        <sphereGeometry args={[1.83, 56, 42, phiStart, phiLength, 0.72, Math.PI - 0.72]} />
        <meshStandardMaterial
          map={currentRetinaTex}
          roughness={0.45}
          side={THREE.BackSide}
          emissive={getEmissive('retina')}
          emissiveIntensity={getEmissiveIntensity('retina')}
        />
      </mesh>

      {/* Retinal Detachment Visual Cue (Elevated corrugated retinal fold) */}
      {isRetinalDetachment && (
        <mesh position={[0.85, 0.25, -1.25]} rotation={[0.3, -0.5, 0.2]}>
          <sphereGeometry args={[0.62, 24, 24, 0, Math.PI * 0.9, 0, Math.PI * 0.55]} />
          <meshStandardMaterial
            color="#fda4af"
            roughness={0.5}
            transparent
            opacity={0.85}
            side={THREE.DoubleSide}
            emissive="#fb7185"
            emissiveIntensity={0.45}
          />
        </mesh>
      )}

      {/* 4. MACULA LUTEA & FOVEA */}
      <mesh
        position={[0.2, 0, -1.79]}
        onClick={handleSelect('macula')}
        onPointerOver={handlePointerOver('macula')}
        onPointerOut={handlePointerOut('macula')}
      >
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial
          color="#facc15"
          transparent
          opacity={isPartActive('macula') ? 0.85 : 0.28}
          emissive={getEmissive('macula', '#ca8a04')}
          emissiveIntensity={isPartActive('macula') ? 0.7 : 0.15}
        />
      </mesh>

      {/* 5. VITREOUS HUMOR (Clear Posterior Hydrogel) */}
      {!cutaway && mode !== 'optics' && (
        <mesh
          onClick={handleSelect('vitreous')}
          onPointerOver={handlePointerOver('vitreous')}
          onPointerOut={handlePointerOut('vitreous')}
        >
          <sphereGeometry args={[1.74, 36, 36]} />
          <meshPhysicalMaterial
            color="#93c5fd"
            transparent
            opacity={isPartActive('vitreous') ? 0.28 : 0.08}
            roughness={0.1}
            transmission={0.6}
            depthWrite={false}
          />
        </mesh>
      )}

      {/* 6. CORNEA (Transparent Anterior Dome, IOR = 1.376) */}
      <group position={[0, 0, 1.32 + exp * 1.1]}>
        <mesh
          rotation={[Math.PI / 2, 0, 0]}
          scale={isKeratoconus ? [1.0, 1.48, 1.0] : [1, 1, 1]}
          onClick={handleSelect('cornea')}
          onPointerOver={handlePointerOver('cornea')}
          onPointerOut={handlePointerOut('cornea')}
        >
          <sphereGeometry args={[1.08, 48, 32, phiStart, phiLength, 0, Math.PI * 0.42]} />
          <meshPhysicalMaterial
            color={isKeratoconus ? '#7dd3fc' : '#e0f2fe'}
            transparent
            opacity={isKeratoconus ? 0.65 : 0.34}
            roughness={0.05}
            metalness={0.02}
            ior={1.376}
            reflectivity={0.9}
            clearcoat={1.0}
            side={THREE.DoubleSide}
            emissive={getEmissive('cornea')}
            emissiveIntensity={getEmissiveIntensity('cornea')}
          />
        </mesh>
      </group>

      {/* 7. ANTERIOR CHAMBER & AQUEOUS */}
      <mesh
        position={[0, 0, 1.66 + exp * 0.7]}
        onClick={handleSelect('anterior-chamber')}
        onPointerOver={handlePointerOver('anterior-chamber')}
        onPointerOut={handlePointerOut('anterior-chamber')}
      >
        <sphereGeometry args={[0.76, 32, 24, phiStart, phiLength, 0, Math.PI * 0.5]} />
        <meshStandardMaterial
          color={isGlaucoma ? '#22d3ee' : '#67e8f9'}
          transparent
          opacity={isPartActive('anterior-chamber') || isGlaucoma ? 0.32 : 0.05}
          depthWrite={false}
          emissive={getEmissive('anterior-chamber')}
          emissiveIntensity={getEmissiveIntensity('anterior-chamber')}
        />
      </mesh>

      {/* 8. IRIS (Pigmented Contractile Diaphragm) */}
      <group position={[0, 0, 1.48 + exp * 0.45]}>
        <mesh
          onClick={handleSelect('iris')}
          onPointerOver={handlePointerOver('iris')}
          onPointerOut={handlePointerOut('iris')}
        >
          <ringGeometry
            args={[isUveitis ? 0.22 : 0.32, 0.96, 64, 1, cutaway ? -Math.PI / 2 : 0, cutaway ? Math.PI : Math.PI * 2]}
          />
          <meshStandardMaterial
            map={irisTex}
            color={isUveitis ? '#fda4af' : '#ffffff'}
            roughness={0.45}
            side={THREE.DoubleSide}
            emissive={getEmissive('iris')}
            emissiveIntensity={getEmissiveIntensity('iris')}
          />
        </mesh>

        {/* 9. PUPIL (Central Aperture) */}
        <mesh
          position={[0, 0, -0.01]}
          onClick={handleSelect('pupil')}
          onPointerOver={handlePointerOver('pupil')}
          onPointerOut={handlePointerOut('pupil')}
        >
          <circleGeometry args={[isUveitis ? 0.22 : 0.32, 48, cutaway ? -Math.PI / 2 : 0, cutaway ? Math.PI : Math.PI * 2]} />
          <meshBasicMaterial
            color={isPartActive('pupil') ? '#1e293b' : '#020408'}
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* 10. CRYSTALLINE LENS (Biconvex Transparent Lens — Cloudy Amber in Cataract) */}
      <mesh
        position={[0, 0, 1.06 + exp * 0.15]}
        scale={[1, 1, 0.48]}
        onClick={handleSelect('lens')}
        onPointerOver={handlePointerOver('lens')}
        onPointerOut={handlePointerOut('lens')}
      >
        <sphereGeometry args={[0.68, 48, 32, phiStart, phiLength]} />
        <meshPhysicalMaterial
          color={isCataract ? '#d97706' : '#fef3c7'}
          transparent
          opacity={isCataract ? 0.92 : 0.52}
          roughness={isCataract ? 0.72 : 0.06}
          ior={1.41}
          clearcoat={isCataract ? 0.1 : 0.9}
          side={THREE.DoubleSide}
          emissive={getEmissive('lens')}
          emissiveIntensity={getEmissiveIntensity('lens')}
        />
      </mesh>

      {/* 11. CILIARY BODY & ZONULES OF ZINN */}
      <group position={[0, 0, 1.12 + exp * 0.2]}>
        <mesh
          onClick={handleSelect('ciliary-body')}
          onPointerOver={handlePointerOver('ciliary-body')}
          onPointerOut={handlePointerOut('ciliary-body')}
        >
          <torusGeometry args={[1.05, 0.14, 16, 48, cutaway ? Math.PI : Math.PI * 2]} />
          <meshStandardMaterial
            color={isUveitis ? '#e11d48' : '#9f1239'}
            roughness={0.5}
            emissive={getEmissive('ciliary-body')}
            emissiveIntensity={getEmissiveIntensity('ciliary-body')}
          />
        </mesh>
        {/* Zonular Fibers */}
        {zonuleAngles.map((a, idx) => {
          if (cutaway && Math.cos(a) < 0) return null;
          return (
            <mesh
              key={idx}
              position={[Math.cos(a) * 0.82, Math.sin(a) * 0.82, -0.04]}
              rotation={[0, 0, a + Math.PI / 2]}
            >
              <cylinderGeometry args={[0.008, 0.008, 0.38, 6]} />
              <meshStandardMaterial color="#cbd5e1" transparent opacity={0.55} />
            </mesh>
          );
        })}
      </group>

      {/* 12. OPTIC NERVE & OPTIC DISC (CN II) */}
      <group position={[-0.45, -0.05, -2.02 - exp * 0.4]} rotation={[0.06, -0.22, 0]}>
        {/* Optic Disc Head */}
        <mesh
          ref={opticDiscRef}
          position={[0, 0, 0.24]}
          rotation={[Math.PI / 2, 0, 0]}
          onClick={handleSelect('optic-nerve')}
          onPointerOver={handlePointerOver('optic-nerve')}
          onPointerOut={handlePointerOut('optic-nerve')}
        >
          <cylinderGeometry args={[0.26, 0.26, 0.12, 32]} />
          <meshStandardMaterial
            color={isGlaucoma ? '#67e8f9' : '#fde047'}
            roughness={0.4}
            emissive={getEmissive('optic-nerve', '#ca8a04')}
            emissiveIntensity={getEmissiveIntensity('optic-nerve') || 0.2}
          />
        </mesh>

        {/* Optic Nerve Trunk & Meningeal Sheath */}
        <mesh
          position={[0, 0, -0.55]}
          rotation={[Math.PI / 2, 0, 0]}
          onClick={handleSelect('optic-nerve')}
          onPointerOver={handlePointerOver('optic-nerve')}
          onPointerOut={handlePointerOut('optic-nerve')}
        >
          <cylinderGeometry args={[0.3, 0.38, 1.55, 32]} />
          <meshStandardMaterial
            color="#e2d5b5"
            roughness={0.5}
            emissive={getEmissive('optic-nerve')}
            emissiveIntensity={getEmissiveIntensity('optic-nerve')}
          />
        </mesh>

        {/* Central Retinal Artery & Vein along Optic Nerve */}
        <mesh position={[0.04, 0.04, -0.55]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.032, 0.032, 1.65, 12]} />
          <meshStandardMaterial color="#dc2626" roughness={0.35} />
        </mesh>
        <mesh position={[-0.04, -0.04, -0.55]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.038, 0.038, 1.65, 12]} />
          <meshStandardMaterial color="#1d4ed8" roughness={0.35} />
        </mesh>
      </group>

      {/* 13. SOLID CROSS-SECTION CUTAWAY WALLS (Sclera / Choroid / Retina thickness) */}
      {cutaway && (
        <group rotation={[0, Math.PI / 2, 0]}>
          {/* Scleral Cross-Section Wall */}
          <mesh>
            <ringGeometry args={[1.91, 2.0, 64, 1, -Math.PI * 0.5, Math.PI]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.45} side={THREE.DoubleSide} />
          </mesh>
          {/* Choroidal Vascular Cross-Section Wall */}
          <mesh>
            <ringGeometry args={[1.83, 1.91, 64, 1, -Math.PI * 0.5, Math.PI]} />
            <meshStandardMaterial color="#7f1d1d" roughness={0.5} side={THREE.DoubleSide} />
          </mesh>
          {/* Retinal Cross-Section Wall */}
          <mesh>
            <ringGeometry args={[1.76, 1.83, 64, 1, -Math.PI * 0.5, Math.PI]} />
            <meshStandardMaterial color="#ea580c" roughness={0.45} side={THREE.DoubleSide} />
          </mesh>
        </group>
      )}

      {/* 14. TRABECULAR MESHWORK / SCHLEMM'S CANAL & ORA SERRATA */}
      <mesh position={[0, 0, 1.56]}>
        <torusGeometry args={[1.01, 0.035, 12, 48, cutaway ? Math.PI : Math.PI * 2]} />
        <meshStandardMaterial
          color={isGlaucoma ? '#22d3ee' : '#94a3b8'}
          roughness={0.4}
          emissive={getEmissive('anterior-chamber')}
          emissiveIntensity={getEmissiveIntensity('anterior-chamber')}
        />
      </mesh>
      <mesh position={[0, 0, 0.72]}>
        <torusGeometry args={[1.72, 0.03, 10, 48, cutaway ? Math.PI : Math.PI * 2]} />
        <meshStandardMaterial color="#c2410c" roughness={0.6} />
      </mesh>

      {/* 15. EXTRAOCULAR MUSCLES (6 EOMs: 4 Recti + 2 Obliques) */}
      {mode !== 'optics' && (
        <group>
          {/* Superior Rectus */}
          <group position={[0, 2.02, -0.7]} rotation={[-0.24, 0, 0]}>
            <mesh
              scale={[1.4, 0.28, 1]}
              onClick={handleSelect('extraocular-muscles')}
              onPointerOver={handlePointerOver('extraocular-muscles')}
              onPointerOut={handlePointerOut('extraocular-muscles')}
            >
              <cylinderGeometry args={[0.22, 0.18, 2.5, 16]} />
              <meshStandardMaterial
                color="#b91c1c"
                roughness={0.55}
                emissive={getEmissive('extraocular-muscles')}
                emissiveIntensity={getEmissiveIntensity('extraocular-muscles')}
              />
            </mesh>
            <mesh position={[0, -0.04, 1.35]} rotation={[Math.PI / 2, 0, 0]} scale={[1.35, 0.22, 1]}>
              <boxGeometry args={[0.32, 0.14, 0.55]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
            </mesh>
          </group>

          {/* Inferior Rectus */}
          <group position={[0, -2.02, -0.7]} rotation={[0.24, 0, 0]}>
            <mesh
              scale={[1.4, 0.28, 1]}
              onClick={handleSelect('extraocular-muscles')}
              onPointerOver={handlePointerOver('extraocular-muscles')}
              onPointerOut={handlePointerOut('extraocular-muscles')}
            >
              <cylinderGeometry args={[0.22, 0.18, 2.5, 16]} />
              <meshStandardMaterial
                color="#b91c1c"
                roughness={0.55}
                emissive={getEmissive('extraocular-muscles')}
                emissiveIntensity={getEmissiveIntensity('extraocular-muscles')}
              />
            </mesh>
            <mesh position={[0, 0.04, 1.35]} rotation={[Math.PI / 2, 0, 0]} scale={[1.35, 0.22, 1]}>
              <boxGeometry args={[0.32, 0.14, 0.55]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
            </mesh>
          </group>

          {/* Medial Rectus (Nasal side -X) */}
          <group position={[-2.02, 0, -0.7]} rotation={[0, -0.24, Math.PI / 2]}>
            <mesh
              scale={[1.4, 0.28, 1]}
              onClick={handleSelect('extraocular-muscles')}
              onPointerOver={handlePointerOver('extraocular-muscles')}
              onPointerOut={handlePointerOut('extraocular-muscles')}
            >
              <cylinderGeometry args={[0.22, 0.18, 2.5, 16]} />
              <meshStandardMaterial
                color="#b91c1c"
                roughness={0.55}
                emissive={getEmissive('extraocular-muscles')}
                emissiveIntensity={getEmissiveIntensity('extraocular-muscles')}
              />
            </mesh>
          </group>

          {/* Lateral Rectus (Temporal side +X, hidden in cutaway so internal view is clear) */}
          {!cutaway && (
            <group position={[2.02, 0, -0.7]} rotation={[0, 0.24, Math.PI / 2]}>
              <mesh
                scale={[1.4, 0.28, 1]}
                onClick={handleSelect('extraocular-muscles')}
                onPointerOver={handlePointerOver('extraocular-muscles')}
                onPointerOut={handlePointerOut('extraocular-muscles')}
              >
                <cylinderGeometry args={[0.22, 0.18, 2.5, 16]} />
                <meshStandardMaterial
                  color="#b91c1c"
                  roughness={0.55}
                  emissive={getEmissive('extraocular-muscles')}
                  emissiveIntensity={getEmissiveIntensity('extraocular-muscles')}
                />
              </mesh>
            </group>
          )}

          {/* Superior Oblique + Trochlea */}
          <group position={[-1.15, 1.75, 0.3]} rotation={[0.4, -0.45, -0.6]}>
            <mesh
              scale={[1.1, 0.25, 1]}
              onClick={handleSelect('extraocular-muscles')}
              onPointerOver={handlePointerOver('extraocular-muscles')}
              onPointerOut={handlePointerOut('extraocular-muscles')}
            >
              <cylinderGeometry args={[0.16, 0.14, 1.9, 14]} />
              <meshStandardMaterial
                color="#991b1b"
                roughness={0.55}
                emissive={getEmissive('extraocular-muscles')}
                emissiveIntensity={getEmissiveIntensity('extraocular-muscles')}
              />
            </mesh>
          </group>

          {/* Inferior Oblique */}
          <group position={[0.85, -1.85, 0.25]} rotation={[0.15, 0.55, 0.65]}>
            <mesh
              scale={[1.1, 0.25, 1]}
              onClick={handleSelect('extraocular-muscles')}
              onPointerOver={handlePointerOver('extraocular-muscles')}
              onPointerOut={handlePointerOut('extraocular-muscles')}
            >
              <cylinderGeometry args={[0.16, 0.14, 1.7, 14]} />
              <meshStandardMaterial
                color="#991b1b"
                roughness={0.55}
                emissive={getEmissive('extraocular-muscles')}
                emissiveIntensity={getEmissiveIntensity('extraocular-muscles')}
              />
            </mesh>
          </group>
        </group>
      )}

      {/* 3D FLOATING ANATOMICAL PINS (When Labels Enabled in Anatomy Mode) */}
      {showLabels && mode === 'anatomy' && (
        <group>
          {ANATOMY_PARTS.filter((_, i) => i % 2 === 0 || selectedPartId === ANATOMY_PARTS[i].id).map(
            (part) => {
              const active = selectedPartId === part.id || hoveredPartId === part.id;
              return (
                <Html
                  key={part.id}
                  position={part.target}
                  center
                  distanceFactor={8}
                  zIndexRange={[10, 0]}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedPartId(part.id);
                    }}
                    className={`px-2 py-0.5 rounded-full text-[11px] font-medium whitespace-nowrap transition-all border backdrop-blur-md cursor-pointer ${
                      active
                        ? 'bg-cyan-500/90 text-slate-950 border-cyan-300 scale-110 shadow-lg shadow-cyan-500/30'
                        : 'bg-slate-950/75 text-slate-200 border-slate-700/80 hover:border-cyan-400/70 hover:text-cyan-300'
                    }`}
                  >
                    {part.name}
                  </button>
                </Html>
              );
            }
          )}
        </group>
      )}
    </group>
  );
}
