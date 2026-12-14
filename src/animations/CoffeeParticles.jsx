import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createSoftGlowTexture } from './AnimationHelpers';

/**
 * Subtle ambient champagne-gold dust particles floating in the spotlight.
 */
export function AmbientGoldParticles({ count = 90 }) {
  const pointsRef = useRef(null);

  const { positions, speeds, texture } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const spd = new Float32Array(count);

    for (let i = 0; i < count; i += 1) {
      const radius = 2.2 + ((i * 41) % 30) * 0.14;
      const theta = (i * 2.39996) % (Math.PI * 2);
      pos[i * 3] = Math.cos(theta) * radius;
      pos[i * 3 + 1] = -2.0 + ((i * 19) % 40) * 0.13;
      pos[i * 3 + 2] = Math.sin(theta) * radius - 0.5;
      spd[i] = 0.2 + ((i * 7) % 10) * 0.04;
    }

    const tex = createSoftGlowTexture('rgba(233, 220, 199, 1)', 'rgba(198, 161, 107, 0)');
    return { positions: pos, speeds: spd, texture: tex };
  }, [count]);

  useEffect(() => {
    return () => {
      if (texture) texture.dispose();
    };
  }, [texture]);

  useFrame(({ clock }) => {
    if (!pointsRef.current) return;
    const t = clock.getElapsedTime();
    const attr = pointsRef.current.geometry.attributes.position;
    for (let i = 0; i < count; i += 1) {
      const idx = i * 3;
      attr.array[idx + 1] += Math.sin(t * speeds[i] + i) * 0.0018;
      attr.array[idx] += Math.cos(t * 0.35 + i) * 0.0009;
    }
    attr.needsUpdate = true;
    pointsRef.current.rotation.y = t * 0.025;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.085}
        map={texture}
        color="#C6A16B"
        transparent
        opacity={0.62}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
      />
    </points>
  );
}

/**
 * Organic rising steam wisps appearing when the coffee settles / reassembles.
 */
export function SteamParticles({ intensityRef, count = 18 }) {
  const groupRef = useRef(null);

  const { sprites, texture } = useMemo(() => {
    const tex = createSoftGlowTexture('rgba(233, 220, 199, 0.9)', 'rgba(233, 220, 199, 0)');
    const items = [];
    for (let i = 0; i < count; i += 1) {
      items.push({
        phase: i / count,
        offsetX: (Math.sin(i * 2.1) * 0.28),
        offsetZ: (Math.cos(i * 1.7) * 0.28),
        speed: 0.22 + (i % 5) * 0.04,
        baseScale: 0.45 + (i % 4) * 0.14,
      });
    }
    return { sprites: items, texture: tex };
  }, [count]);

  useEffect(() => {
    return () => {
      if (texture) texture.dispose();
    };
  }, [texture]);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;
    const t = clock.getElapsedTime();
    const strength = intensityRef?.current ?? 0;

    groupRef.current.children.forEach((child, idx) => {
      const cfg = sprites[idx];
      if (!cfg) return;
      const cycle = (t * cfg.speed + cfg.phase) % 1;
      child.position.y = 1.42 + cycle * 1.75;
      child.position.x = cfg.offsetX + Math.sin(t * 0.9 + idx) * 0.14 * cycle;
      child.position.z = cfg.offsetZ + Math.cos(t * 0.7 + idx) * 0.12 * cycle;

      const scale = cfg.baseScale * (0.65 + cycle * 1.15);
      child.scale.set(scale, scale * 1.35, 1);

      const envelope = Math.sin(cycle * Math.PI);
      if (child.material) {
        child.material.opacity = envelope * 0.24 * strength;
      }
    });
  });

  return (
    <group ref={groupRef}>
      {sprites.map((cfg, idx) => (
        <sprite key={idx}>
          <spriteMaterial
            map={texture}
            color="#E9DCC7"
            transparent
            opacity={0}
            depthWrite={false}
          />
        </sprite>
      ))}
    </group>
  );
}
