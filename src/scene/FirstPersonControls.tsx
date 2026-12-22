import React, { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { COLLIDERS, ENTRY_START_POSE, SHOP, SPAWN_POSE } from '../data/shopLayout';

interface FirstPersonControlsProps {
  mode: 'landing' | 'entering' | 'explore';
  onEnterComplete: () => void;
  onPointerLockChange: (locked: boolean) => void;
}

/** Check if a circle (x, z, r) intersects any solid AABB collider */
function collidesAt(x: number, z: number, r: number): boolean {
  for (let i = 0; i < COLLIDERS.length; i++) {
    const b = COLLIDERS[i];
    const nearestX = Math.max(b.minX, Math.min(x, b.maxX));
    const nearestZ = Math.max(b.minZ, Math.min(z, b.maxZ));
    const dx = x - nearestX;
    const dz = z - nearestZ;
    if (dx * dx + dz * dz < r * r) {
      return true;
    }
  }
  return false;
}

export const FirstPersonControls: React.FC<FirstPersonControlsProps> = ({
  mode,
  onEnterComplete,
  onPointerLockChange,
}) => {
  const { camera, gl } = useThree();

  const yawRef = useRef(ENTRY_START_POSE.yaw);
  const pitchRef = useRef(ENTRY_START_POSE.pitch);
  const posRef = useRef(new THREE.Vector3(...ENTRY_START_POSE.position));
  const enterProgressRef = useRef(0);
  const bobTimeRef = useRef(0);

  const keysRef = useRef<Set<string>>(new Set());
  const isDraggingRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const isLockedRef = useRef(false);

  // Set initial camera orientation order for clean FPS yaw/pitch
  useEffect(() => {
    camera.rotation.order = 'YXZ';
  }, [camera]);

  // Reset camera pose whenever returning to landing or starting entry transition
  useEffect(() => {
    if (mode === 'landing') {
      posRef.current.set(...ENTRY_START_POSE.position);
      yawRef.current = ENTRY_START_POSE.yaw;
      pitchRef.current = ENTRY_START_POSE.pitch;
      enterProgressRef.current = 0;
      camera.position.copy(posRef.current);
      camera.rotation.set(pitchRef.current, yawRef.current, 0, 'YXZ');
    } else if (mode === 'entering') {
      enterProgressRef.current = 0;
    }
  }, [mode, camera]);

  // Keyboard & Mouse / Pointer-Lock listeners
  useEffect(() => {
    const dom = gl.domElement;

    const onKeyDown = (e: KeyboardEvent) => {
      if (mode !== 'explore') return;
      keysRef.current.add(e.code);
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.code);
    };

    const onMouseDown = (e: MouseEvent) => {
      if (mode !== 'explore') return;
      if (e.button === 0 && !isLockedRef.current) {
        isDraggingRef.current = true;
        lastMouseRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const onMouseUp = () => {
      isDraggingRef.current = false;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (mode !== 'explore') return;
      const sensitivity = 0.0028;

      if (isLockedRef.current) {
        yawRef.current -= e.movementX * sensitivity;
        pitchRef.current -= e.movementY * sensitivity;
      } else if (isDraggingRef.current) {
        const dx = e.clientX - lastMouseRef.current.x;
        const dy = e.clientY - lastMouseRef.current.y;
        lastMouseRef.current = { x: e.clientX, y: e.clientY };
        yawRef.current -= dx * sensitivity * 1.15;
        pitchRef.current -= dy * sensitivity * 1.15;
      } else {
        return;
      }

      // Clamp pitch so the user cannot flip upside-down
      pitchRef.current = Math.max(-1.15, Math.min(1.15, pitchRef.current));
    };

    const onPointerLockChangeEvent = () => {
      const locked = document.pointerLockElement === dom;
      isLockedRef.current = locked;
      onPointerLockChange(locked);
    };

    const onBlur = () => {
      keysRef.current.clear();
      isDraggingRef.current = false;
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('blur', onBlur);
    dom.addEventListener('mousedown', onMouseDown);
    document.addEventListener('pointerlockchange', onPointerLockChangeEvent);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('blur', onBlur);
      dom.removeEventListener('mousedown', onMouseDown);
      document.removeEventListener('pointerlockchange', onPointerLockChangeEvent);
    };
  }, [gl, mode, onPointerLockChange]);

  // Pre-allocated vectors to avoid GC inside useFrame
  const forwardVec = useRef(new THREE.Vector3());
  const rightVec = useRef(new THREE.Vector3());
  const moveVec = useRef(new THREE.Vector3());
  const startPos = useRef(new THREE.Vector3(...ENTRY_START_POSE.position));
  const spawnPos = useRef(new THREE.Vector3(...SPAWN_POSE.position));

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);

    if (mode === 'landing') {
      // Gentle breathing preview drift behind the frosted overlay
      const t = performance.now() * 0.00025;
      camera.position.set(
        ENTRY_START_POSE.position[0] + Math.sin(t) * 0.35,
        ENTRY_START_POSE.position[1],
        ENTRY_START_POSE.position[2]
      );
      camera.rotation.set(ENTRY_START_POSE.pitch, ENTRY_START_POSE.yaw + Math.sin(t * 0.7) * 0.04, 0, 'YXZ');
      return;
    }

    if (mode === 'entering') {
      enterProgressRef.current = Math.min(1, enterProgressRef.current + dt / 1.15);
      // Smooth easeInOutCubic
      const p = enterProgressRef.current;
      const ease = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;

      posRef.current.lerpVectors(startPos.current, spawnPos.current, ease);
      yawRef.current = THREE.MathUtils.lerp(ENTRY_START_POSE.yaw, SPAWN_POSE.yaw, ease);
      pitchRef.current = THREE.MathUtils.lerp(ENTRY_START_POSE.pitch, SPAWN_POSE.pitch, ease);

      camera.position.copy(posRef.current);
      camera.rotation.set(pitchRef.current, yawRef.current, 0, 'YXZ');

      if (enterProgressRef.current >= 1) {
        onEnterComplete();
      }
      return;
    }

    // EXPLORE mode: smooth WASD / Arrow movement with sliding AABB collision
    const keys = keysRef.current;
    let f = 0;
    let r = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) r += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) r -= 1;

    const moving = f !== 0 || r !== 0;
    if (moving) {
      const speed = 6.2; // comfortable walking speed (~6.2 ft/s ≈ 1.9 m/s)
      forwardVec.current.set(-Math.sin(yawRef.current), 0, -Math.cos(yawRef.current));
      rightVec.current.set(Math.cos(yawRef.current), 0, -Math.sin(yawRef.current));

      moveVec.current
        .set(0, 0, 0)
        .addScaledVector(forwardVec.current, f)
        .addScaledVector(rightVec.current, r)
        .normalize()
        .multiplyScalar(speed * dt);

      const radius = SHOP.playerRadius;
      const nextX = posRef.current.x + moveVec.current.x;
      const nextZ = posRef.current.z + moveVec.current.z;

      // Sliding collision resolution: test X and Z independently
      if (!collidesAt(nextX, posRef.current.z, radius)) {
        posRef.current.x = nextX;
      }
      if (!collidesAt(posRef.current.x, nextZ, radius)) {
        posRef.current.z = nextZ;
      }

      bobTimeRef.current += dt * 8.5;
    }

    const bobOffset = moving ? Math.sin(bobTimeRef.current) * 0.045 : 0;
    posRef.current.y = SHOP.eyeHeight + bobOffset;

    camera.position.copy(posRef.current);
    camera.rotation.set(pitchRef.current, yawRef.current, 0, 'YXZ');
  });

  return null;
};
