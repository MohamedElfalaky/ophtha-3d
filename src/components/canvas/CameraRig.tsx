import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { useAppStore } from '../../store/useAppStore';

const DEFAULT_POS = new THREE.Vector3(4.6, 1.7, 4.4);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

const OPTICS_POS = new THREE.Vector3(6.8, 0.5, 0.35);
const OPTICS_TARGET = new THREE.Vector3(0, 0, 0.45);

export function CameraRig() {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const { camera } = useThree();

  const mode = useAppStore((s) => s.mode);
  const resetView = useAppStore((s) => s.resetView);

  const desiredPos = useRef(DEFAULT_POS.clone());
  const desiredTarget = useRef(DEFAULT_TARGET.clone());
  const isTransitioning = useRef(true);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        resetView();
        desiredPos.current.copy(DEFAULT_POS);
        desiredTarget.current.copy(DEFAULT_TARGET);
        isTransitioning.current = true;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [resetView]);

  // Only reposition camera when switching modes (e.g. entering Optics Lab) — never on part click
  useEffect(() => {
    if (mode === 'optics') {
      desiredPos.current.copy(OPTICS_POS);
      desiredTarget.current.copy(OPTICS_TARGET);
      isTransitioning.current = true;
      return;
    }

    desiredPos.current.copy(DEFAULT_POS);
    desiredTarget.current.copy(DEFAULT_TARGET);
    isTransitioning.current = true;
  }, [mode]);

  useFrame((_, delta) => {
    if (!controlsRef.current || !isTransitioning.current) return;

    const lerpFactor = 1 - Math.exp(-5.2 * delta);
    camera.position.lerp(desiredPos.current, lerpFactor);
    controlsRef.current.target.lerp(desiredTarget.current, lerpFactor);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(desiredPos.current) < 0.03 &&
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.03
    ) {
      isTransitioning.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      enablePan
      enableRotate
      enableZoom
      dampingFactor={0.07}
      rotateSpeed={0.85}
      minDistance={1.6}
      maxDistance={13}
      onStart={() => {
        // Yield control immediately when instructor manually drags/rotates
        isTransitioning.current = false;
      }}
    />
  );
}
