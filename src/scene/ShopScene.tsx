import React, { useCallback } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import { Architecture } from './Architecture';
import { FixturesAndMerch } from './FixturesAndMerch';
import { FirstPersonControls } from './FirstPersonControls';

interface ShopSceneProps {
  mode: 'landing' | 'entering' | 'explore';
  onEnterComplete: () => void;
  onPointerLockChange: (locked: boolean) => void;
  canvasRef: React.MutableRefObject<HTMLCanvasElement | null>;
}

export const ShopScene: React.FC<ShopSceneProps> = ({
  mode,
  onEnterComplete,
  onPointerLockChange,
  canvasRef,
}) => {
  const handleCreated = useCallback(
    ({ gl }: { gl: THREE.WebGLRenderer }) => {
      canvasRef.current = gl.domElement;
    },
    [canvasRef]
  );

  return (
    <Canvas
      shadows="soft"
      dpr={[1, 2]}
      camera={{ fov: 62, near: 0.1, far: 120 }}
      gl={{
        antialias: true,
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
        powerPreference: 'high-performance',
      }}
      onCreated={handleCreated}
      className="w-full h-full block"
    >
      <color attach="background" args={['#CFEAF4']} />
      <fog attach="fog" args={['#E6F1F4', 28, 70]} />

      {/* Procedural HDR-like environment for crisp reflections on glass, chrome & terrazzo */}
      <Environment resolution={256} frames={1} environmentIntensity={0.65}>
        <Lightformer
          form="rect"
          intensity={1.9}
          color="#FFFBF0"
          position={[0, 10, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[25, 20, 1]}
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#E2F4FF"
          position={[5, 4, 12]}
          rotation={[0, Math.PI, 0]}
          scale={[14, 7, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#A6D9DC"
          position={[-12, 4, 0]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[18, 8, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          color="#F7C7B2"
          position={[12, 4, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[18, 8, 1]}
        />
      </Environment>

      {/* Base Ambient & Coastal Hemisphere Fill */}
      <ambientLight intensity={0.48} color="#FFFBF4" />
      <hemisphereLight args={['#F6FAFC', '#E6DFD2', 0.55]} />

      {/* Directional Sunlight entering through South-East storefront window */}
      <directionalLight
        position={[9.5, 13.5, 18.0]}
        intensity={1.35}
        color="#FFF5E2"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
        shadow-camera-near={2}
        shadow-camera-far={48}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* Warm Retail Zone Lights (matching track bars & recessed downlights) */}
      {/* Central Island overhead pool */}
      <pointLight position={[-0.35, 8.2, 0.0]} intensity={24} distance={20} decay={2} color="#FFF3DC" />
      {/* Casual & Activewear Back Wall mural wash */}
      <pointLight position={[0.0, 7.6, -6.8]} intensity={22} distance={18} decay={2} color="#FFF5E4" />
      {/* Kids Swim West Wall */}
      <pointLight position={[-8.8, 7.4, -1.0]} intensity={16} distance={16} decay={2} color="#FFF4DF" />
      {/* POS Reception Counter */}
      <pointLight position={[-8.8, 7.4, 6.2]} intensity={16} distance={16} decay={2} color="#FFF6E8" />
      {/* East Swim Gear Wall */}
      <pointLight position={[9.0, 7.6, 1.5]} intensity={18} distance={16} decay={2} color="#FFF5E2" />
      {/* Inside Fitting Room (warm inviting glow) */}
      <pointLight position={[-9.2, 8.2, -7.2]} intensity={15} distance={12} decay={2} color="#FFF0D4" />
      {/* Inside Staff Storage Closet */}
      <pointLight position={[9.2, 8.2, -7.2]} intensity={14} distance={12} decay={2} color="#FFF4E4" />

      <Architecture />
      <FixturesAndMerch />
      <FirstPersonControls
        mode={mode}
        onEnterComplete={onEnterComplete}
        onPointerLockChange={onPointerLockChange}
      />
    </Canvas>
  );
};
