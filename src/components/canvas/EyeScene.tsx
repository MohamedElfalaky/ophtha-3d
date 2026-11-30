import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer } from '@react-three/drei';
import { EyeModel } from './EyeModel';
import { CameraRig } from './CameraRig';
import { OpticsRays } from './OpticsRays';

export function EyeScene() {
  return (
    <div className="w-full h-full relative">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [4.6, 1.7, 4.4], fov: 38, near: 0.1, far: 100 }}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={['#070B12']} />
        <fog attach="fog" args={['#070B12', 12, 26]} />

        {/* Studio Medical Lighting (100% Offline, No External HDRI Fetch) */}
        <ambientLight intensity={0.65} />
        <hemisphereLight args={['#e0f2fe', '#0f172a', 0.7]} />
        <directionalLight position={[6, 8, 6]} intensity={2.0} color="#f8fafc" castShadow />
        <directionalLight position={[-6, 3, -4]} intensity={1.1} color="#38bdf8" />
        <pointLight position={[0, -4, 4]} intensity={0.8} color="#bae6fd" />
        <pointLight position={[1.5, 0.5, 2.5]} intensity={0.9} color="#fef3c7" />

        <Environment resolution={256}>
          <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[4, 5, 5]} scale={[6, 4, 1]} target={[0, 0, 0]} />
          <Lightformer form="rect" intensity={1.4} color="#38bdf8" position={[-5, 2, 3]} scale={[5, 4, 1]} target={[0, 0, 0]} />
          <Lightformer form="ring" intensity={1.1} color="#bae6fd" position={[0, 6, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[8, 8, 1]} />
        </Environment>

        <Suspense fallback={null}>
          <EyeModel />
          <OpticsRays />
          <ContactShadows
            position={[0, -2.55, 0]}
            opacity={0.45}
            scale={12}
            blur={2.4}
            far={4}
            color="#000000"
          />
        </Suspense>

        <CameraRig />
      </Canvas>
    </div>
  );
}
