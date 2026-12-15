import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import {
  INTRO_DURATION,
  createCupLathePoints,
  createHandleCurve,
  createSaucerLathePoints,
  generateBeanConfigs,
  generateDropletConfigs,
} from './AnimationHelpers';
import { AmbientGoldParticles, SteamParticles } from './CoffeeParticles';

/**
 * Procedural roasted coffee bean mesh with characteristic central crease.
 */
function CoffeeBean({ scale = 0.13, rotation = [0, 0, 0], isMobile = false }) {
  return (
    <group scale={scale} rotation={rotation}>
      <mesh castShadow={!isMobile}>
        <sphereGeometry args={[1, isMobile ? 12 : 16, isMobile ? 10 : 12]} />
        <meshStandardMaterial
          color="#3b2214"
          roughness={0.38}
          metalness={0.08}
        />
      </mesh>
      <mesh position={[0, 0, 0.86]} scale={[0.16, 0.84, 0.22]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#17110E" roughness={0.7} />
      </mesh>
    </group>
  );
}

/**
 * Custom animated espresso liquid + golden crema + splash crown mesh
 * so the dark espresso liquid remains unmistakably visible during the explosion.
 */
function EspressoLiquidAssembly({
  liquidGroupRef,
  splashRingRef,
  cremaRef,
  waveUniforms,
  isMobile,
}) {
  const liquidShaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: waveUniforms,
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uTurbulence;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying float vWave;

        void main() {
          vec3 pos = position;
          float radial = length(pos.xz);
          float angle = radial > 0.001 ? atan(pos.z, pos.x) : 0.0;
          float ripple = sin(radial * 10.0 - uTime * 3.2) * 0.035 * uTurbulence;
          float swirl = cos(angle * 4.0 + uTime * 2.2) * 0.025 * uTurbulence;
          if (pos.y > 0.2) {
            pos.y += ripple + swirl;
          }
          vWave = ripple + swirl;
          vec4 worldPosition = modelMatrix * vec4(pos, 1.0);
          vWorldPos = worldPosition.xyz;
          vNormal = normalize(normalMatrix * normal);
          gl_Position = projectionMatrix * viewMatrix * worldPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uTurbulence;
        varying vec3 vNormal;
        varying vec3 vWorldPos;
        varying float vWave;

        void main() {
          vec3 safeNormal = length(vNormal) > 0.001 ? normalize(vNormal) : vec3(0.0, 1.0, 0.0);
          vec3 viewDir = normalize(cameraPosition - vWorldPos);
          float fresnel = pow(1.0 - max(dot(viewDir, safeNormal), 0.0), 3.0);

          vec3 deepEspresso = vec3(0.065, 0.032, 0.020);
          vec3 warmRoast = vec3(0.24, 0.12, 0.06);
          vec3 champagneHighlight = vec3(0.78, 0.63, 0.42);

          vec3 base = mix(deepEspresso, warmRoast, clamp(vWave * 8.0 + 0.35, 0.0, 1.0));
          vec3 color = mix(base, champagneHighlight, fresnel * 0.55);

          gl_FragColor = vec4(color, 0.98);
        }
      `,
    });
  }, [waveUniforms]);

  const splashCrownGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.45, 0.0),
      new THREE.Vector2(0.84, 0.06),
      new THREE.Vector2(1.02, 0.22),
      new THREE.Vector2(1.12, 0.42),
      new THREE.Vector2(1.05, 0.48),
      new THREE.Vector2(0.92, 0.28),
      new THREE.Vector2(0.74, 0.14),
    ];
    return new THREE.LatheGeometry(pts, isMobile ? 28 : 44);
  }, [isMobile]);

  const segs = isMobile ? 28 : 44;

  return (
    <group ref={liquidGroupRef} position={[0, 0.58, 0]}>
      {/* Main dark espresso liquid body */}
      <mesh castShadow={!isMobile} receiveShadow={!isMobile} material={liquidShaderMaterial}>
        <cylinderGeometry args={[0.88, 0.64, 0.72, segs, 6]} />
      </mesh>

      {/* Glossy dark liquid dome cap */}
      <mesh position={[0, 0.36, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.88, segs]} />
        <meshStandardMaterial
          color="#1b0e08"
          roughness={0.12}
          metalness={0.15}
        />
      </mesh>

      {/* Golden-brown coffee crema layer */}
      <group ref={cremaRef} position={[0, 0.375, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow={!isMobile}>
          <ringGeometry args={[0.16, 0.85, segs]} />
          <meshStandardMaterial
            color="#c28848"
            roughness={0.4}
            metalness={0.08}
          />
        </mesh>
        <mesh position={[0, 0.008, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.055, 14, segs]} />
          <meshStandardMaterial
            color="#d8a363"
            roughness={0.34}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* Dynamic splash crown collar visible during explosion */}
      <mesh
        ref={splashRingRef}
        geometry={splashCrownGeo}
        position={[0, 0.28, 0]}
        scale={[0.8, 0.01, 0.8]}
        visible={false}
      >
        <meshStandardMaterial
          color="#2a140a"
          roughness={0.14}
          metalness={0.12}
          transparent
          opacity={0.92}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

export function CoffeeScene({
  isMobile = false,
  onProgressTick,
  onComplete,
}) {
  const { camera, size } = useThree();

  const masterGroupRef = useRef(null);
  const cupBodyRef = useRef(null);
  const handleRef = useRef(null);
  const saucerRef = useRef(null);
  const liquidGroupRef = useRef(null);
  const splashRingRef = useRef(null);
  const cremaRef = useRef(null);
  const beansGroupRef = useRef(null);
  const dropletsGroupRef = useRef(null);
  const keyLightRef = useRef(null);

  const steamIntensityRef = useRef(0);
  const explosionProgressRef = useRef(0);
  const elapsedRef = useRef(0);
  const finishedRef = useRef(false);
  const timelineRef = useRef(null);
  const stateProxyRef = useRef({
    camX: 0.2,
    camY: 3.4,
    camZ: 8.6,
    lookY: 0.72,
    steam: 0,
    explode: 0,
    turbulence: 0.2,
  });

  const waveUniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uTurbulence: { value: 0.25 },
    }),
    []
  );

  // Build geometries cleanly (without StrictMode-unsafe premature dispose in useEffect)
  const { cupGeo, saucerGeo, handleGeo, beanConfigs, dropletConfigs } = useMemo(() => {
    const radialSegs = isMobile ? 32 : 60;
    const cGeo = new THREE.LatheGeometry(createCupLathePoints(), radialSegs);
    const sGeo = new THREE.LatheGeometry(createSaucerLathePoints(), radialSegs);
    const hGeo = new THREE.TubeGeometry(createHandleCurve(), 28, 0.105, 14, false);

    return {
      cupGeo: cGeo,
      saucerGeo: sGeo,
      handleGeo: hGeo,
      beanConfigs: generateBeanConfigs(isMobile ? 14 : 24),
      dropletConfigs: generateDropletConfigs(isMobile ? 18 : 30),
    };
  }, [isMobile]);

  // Keep latest callbacks in refs so GSAP timeline never rebuilds on prop changes
  const onProgressTickRef = useRef(onProgressTick);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onProgressTickRef.current = onProgressTick;
    onCompleteRef.current = onComplete;
  }, [onProgressTick, onComplete]);

  // Build a PAUSED GSAP timeline that is scrubbed by useFrame delta.
  // This prevents shader-compilation stalls or mobile lag from skipping the animation.
  useEffect(() => {
    if (
      !cupBodyRef.current ||
      !handleRef.current ||
      !saucerRef.current ||
      !liquidGroupRef.current ||
      !cremaRef.current ||
      !splashRingRef.current
    ) {
      return undefined;
    }

    const cup = cupBodyRef.current;
    const handle = handleRef.current;
    const saucer = saucerRef.current;
    const liquid = liquidGroupRef.current;
    const crema = cremaRef.current;
    const splash = splashRingRef.current;
    const stateProxy = stateProxyRef.current;

    elapsedRef.current = 0;
    finishedRef.current = false;

    cup.position.set(0, -1.6, 0);
    cup.scale.setScalar(0.85);
    cup.rotation.set(0, 0, 0);

    handle.position.set(1.5, -1.6, 0);
    handle.rotation.set(0, 0, 0);

    saucer.position.set(0, -2.7, 0);
    saucer.rotation.set(0, 0, 0);

    liquid.position.set(0, -1.02, 0);
    liquid.scale.setScalar(0.85);

    crema.position.set(0, 0.375, 0);
    splash.visible = false;
    splash.scale.set(0.75, 0.01, 0.75);

    stateProxy.camX = 0.2;
    stateProxy.camY = 3.4;
    stateProxy.camZ = 8.4;
    stateProxy.lookY = 0.72;
    stateProxy.steam = 0;
    stateProxy.explode = 0;
    stateProxy.turbulence = 0.2;

    const tl = gsap.timeline({ paused: true });
    timelineRef.current = tl;

    // SCENE A – DARK INTRO (0.0 -> 1.2s)
    tl.to(
      stateProxy,
      {
        camX: 0.55,
        camY: 2.4,
        camZ: 6.2,
        lookY: 0.75,
        duration: 1.2,
        ease: 'power2.inOut',
      },
      0
    );

    // SCENE B – CUP APPEARANCE (1.2 -> 3.0s)
    tl.to(cup.position, { y: 0, duration: 1.3, ease: 'power3.out' }, 1.2);
    tl.to(cup.scale, { x: 1, y: 1, z: 1, duration: 1.3, ease: 'power3.out' }, 1.2);
    tl.to(liquid.position, { y: 0.58, duration: 1.3, ease: 'power3.out' }, 1.2);
    tl.to(liquid.scale, { x: 1, y: 1, z: 1, duration: 1.3, ease: 'power3.out' }, 1.2);
    tl.to(saucer.position, { y: -0.05, duration: 1.2, ease: 'power3.out' }, 1.45);
    tl.to(handle.position, { x: 0, y: 0, z: 0, duration: 1.15, ease: 'power3.out' }, 1.6);
    tl.to(
      stateProxy,
      {
        camX: 1.05,
        camY: 2.55,
        camZ: 5.5,
        lookY: 0.85,
        steam: 0.45,
        duration: 1.8,
        ease: 'power1.inOut',
      },
      1.2
    );

    // SCENE C – EXPLOSION WITH VISIBLE SUSPENDED LIQUID (3.0 -> 5.8s)
    tl.set(splash, { visible: true }, 3.02);

    tl.to(
      cup.position,
      { x: -0.52, y: -0.45, z: 0.12, duration: 2.2, ease: 'power2.out' },
      3.0
    );
    tl.to(
      cup.rotation,
      { x: 0.12, y: -0.32, z: 0.18, duration: 2.2, ease: 'power2.out' },
      3.0
    );

    tl.to(
      handle.position,
      { x: 1.35, y: 0.35, z: 0.4, duration: 2.2, ease: 'power2.out' },
      3.0
    );
    tl.to(
      handle.rotation,
      { x: -0.22, y: 0.48, z: -0.35, duration: 2.2, ease: 'power2.out' },
      3.0
    );

    tl.to(
      saucer.position,
      { x: -0.15, y: -1.3, z: -0.2, duration: 2.2, ease: 'power2.out' },
      3.0
    );
    tl.to(
      saucer.rotation,
      { x: -0.22, z: -0.14, duration: 2.2, ease: 'power2.out' },
      3.0
    );

    // Suspended dark espresso & golden crema float visibly above the cup
    tl.to(
      liquid.position,
      { x: 0.08, y: 1.42, z: 0.08, duration: 2.1, ease: 'power2.out' },
      3.0
    );
    tl.to(
      liquid.scale,
      { x: 1.12, y: 1.08, z: 1.12, duration: 2.1, ease: 'power2.out' },
      3.0
    );
    tl.to(
      crema.position,
      { y: 0.54, duration: 2.1, ease: 'power2.out' },
      3.0
    );
    tl.to(
      splash.scale,
      { x: 1.16, y: 1.24, z: 1.16, duration: 2.0, ease: 'power2.out' },
      3.05
    );
    tl.to(
      stateProxy,
      {
        camX: -0.9,
        camY: 2.35,
        camZ: 6.3,
        lookY: 0.95,
        explode: 1,
        turbulence: 1.4,
        steam: 0.15,
        duration: 2.6,
        ease: 'power2.out',
      },
      3.0
    );

    // SCENE D – CINEMATIC HOLD WITH SMOOTH ORBITAL MOTION (5.8 -> 7.8s)
    tl.to(
      stateProxy,
      {
        camX: 0.95,
        camY: 2.05,
        camZ: 5.75,
        lookY: 0.95,
        turbulence: 0.95,
        duration: 2.0,
        ease: 'sine.inOut',
      },
      5.8
    );
    tl.to(
      cup.rotation,
      { x: 0.16, y: -0.12, z: 0.14, duration: 2.0, ease: 'sine.inOut' },
      5.8
    );
    tl.to(
      handle.rotation,
      { x: -0.15, y: 0.65, z: -0.28, duration: 2.0, ease: 'sine.inOut' },
      5.8
    );

    // SCENE E – REASSEMBLY (7.8 -> 10.2s)
    tl.to(cup.position, { x: 0, y: 0, z: 0, duration: 2.1, ease: 'power3.inOut' }, 7.8);
    tl.to(cup.rotation, { x: 0, y: 0, z: 0, duration: 2.1, ease: 'power3.inOut' }, 7.8);
    tl.to(handle.position, { x: 0, y: 0, z: 0, duration: 2.1, ease: 'power3.inOut' }, 7.8);
    tl.to(handle.rotation, { x: 0, y: 0, z: 0, duration: 2.1, ease: 'power3.inOut' }, 7.8);
    tl.to(saucer.position, { x: 0, y: -0.05, z: 0, duration: 2.1, ease: 'power3.inOut' }, 7.8);
    tl.to(saucer.rotation, { x: 0, y: 0, z: 0, duration: 2.1, ease: 'power3.inOut' }, 7.8);
    tl.to(liquid.position, { x: 0, y: 0.58, z: 0, duration: 2.1, ease: 'power3.inOut' }, 7.8);
    tl.to(liquid.scale, { x: 1, y: 1, z: 1, duration: 2.1, ease: 'power3.inOut' }, 7.8);
    tl.to(crema.position, { y: 0.375, duration: 2.0, ease: 'power3.inOut' }, 7.8);
    tl.to(splash.scale, { x: 0.72, y: 0.01, z: 0.72, duration: 1.4, ease: 'power2.in' }, 7.9);
    tl.set(splash, { visible: false }, 9.35);
    tl.to(
      stateProxy,
      {
        camX: 0.0,
        camY: 2.35,
        camZ: 4.8,
        lookY: 0.85,
        explode: 0,
        turbulence: 0.25,
        steam: 1.0,
        duration: 2.3,
        ease: 'power2.inOut',
      },
      7.8
    );

    // SCENE F – TRANSITION TO HOMEPAGE (10.2 -> 11.5s)
    tl.to(
      stateProxy,
      {
        camX: 0,
        camY: 1.85,
        camZ: 2.65,
        lookY: 0.95,
        duration: 1.3,
        ease: 'power2.in',
      },
      10.2
    );

    tl.time(0);

    return () => {
      tl.kill();
      timelineRef.current = null;
    };
  }, []);

  // Frame-synced playback loop (immune to initial shader compile delays)
  useFrame(({ clock }, delta) => {
    const t = clock.getElapsedTime();
    waveUniforms.uTime.value = t;

    // Advance timeline strictly by clamped frame delta
    if (timelineRef.current && !finishedRef.current) {
      const clampedDelta = Math.min(delta, 0.045);
      elapsedRef.current = Math.min(INTRO_DURATION, elapsedRef.current + clampedDelta);
      timelineRef.current.time(elapsedRef.current, false);

      onProgressTickRef.current?.(elapsedRef.current);

      if (elapsedRef.current >= INTRO_DURATION) {
        finishedRef.current = true;
        onCompleteRef.current?.();
      }
    }

    // Apply responsive camera framing for portrait/mobile aspect ratios
    const stateProxy = stateProxyRef.current;
    const aspect = size.width / Math.max(size.height, 1);
    const portraitScale = aspect < 1 ? Math.min(1.75, 1.05 / Math.max(aspect, 0.48)) : 1;

    camera.position.set(
      stateProxy.camX * (aspect < 1 ? 0.72 : 1),
      stateProxy.camY + (aspect < 1 ? 0.35 : 0),
      stateProxy.camZ * portraitScale
    );
    camera.lookAt(0, stateProxy.lookY, 0);

    steamIntensityRef.current = stateProxy.steam;
    explosionProgressRef.current = stateProxy.explode;
    waveUniforms.uTurbulence.value = stateProxy.turbulence;

    const explode = explosionProgressRef.current;

    // Gentle hover breathing during explosion/hold
    if (liquidGroupRef.current && explode > 0.05) {
      liquidGroupRef.current.rotation.y = t * 0.45 * explode;
    }

    // Animate coffee beans between base orbit and wide explosion halo
    if (beansGroupRef.current) {
      beansGroupRef.current.children.forEach((beanMesh, idx) => {
        const cfg = beanConfigs[idx];
        if (!cfg) return;
        const bx = THREE.MathUtils.lerp(cfg.basePos[0], cfg.explodePos[0], explode);
        const by = THREE.MathUtils.lerp(cfg.basePos[1], cfg.explodePos[1], explode);
        const bz = THREE.MathUtils.lerp(cfg.basePos[2], cfg.explodePos[2], explode);

        const floatY = Math.sin(t * 1.1 + idx) * 0.08;
        const orbitAngle = t * cfg.orbitSpeed * 0.35;
        const cosA = Math.cos(orbitAngle);
        const sinA = Math.sin(orbitAngle);

        beanMesh.position.set(
          bx * cosA - bz * sinA,
          by + floatY,
          bx * sinA + bz * cosA
        );
        beanMesh.rotation.x = cfg.rot[0] + t * 0.25;
        beanMesh.rotation.y = cfg.rot[1] + t * 0.3;
      });
    }

    // Animate suspended coffee droplets converging back into liquid on reassembly
    if (dropletsGroupRef.current) {
      dropletsGroupRef.current.visible = explode > 0.015;
      dropletsGroupRef.current.children.forEach((drop, idx) => {
        const cfg = dropletConfigs[idx];
        if (!cfg) return;
        const dx = THREE.MathUtils.lerp(cfg.originPos[0], cfg.explodePos[0], explode);
        const dy = THREE.MathUtils.lerp(cfg.originPos[1], cfg.explodePos[1], explode);
        const dz = THREE.MathUtils.lerp(cfg.originPos[2], cfg.explodePos[2], explode);

        drop.position.set(
          dx,
          dy + Math.sin(t * 2.1 + idx) * 0.045 * explode,
          dz
        );
        const s = cfg.scale * (0.25 + explode * 0.95);
        drop.scale.set(s, s * cfg.stretchY, s);
      });
    }

    if (keyLightRef.current) {
      keyLightRef.current.intensity = 42 + Math.sin(t * 1.4) * 3;
    }
  });

  return (
    <>
      <color attach="background" args={['#17110E']} />
      <fog attach="fog" args={['#17110E', 8.5, 22]} />

      {/* Lightweight local studio environment on desktop; fast direct studio rig on mobile */}
      {!isMobile && (
        <Environment resolution={64} frames={1}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={3.2}
              color="#F5E5C8"
              scale={[6, 3, 1]}
              position={[0, 4, 2]}
            />
            <Lightformer
              form="circle"
              intensity={2.4}
              color="#C6A16B"
              scale={[3, 3, 1]}
              position={[-4, 2, 2]}
            />
          </group>
        </Environment>
      )}

      {/* Luxury Champagne-Gold & Warm Rim Lighting */}
      <ambientLight intensity={isMobile ? 0.85 : 0.45} color="#E9DCC7" />
      <directionalLight
        position={[3, 5, 4]}
        intensity={isMobile ? 2.1 : 1.1}
        color="#F3DFC1"
      />
      <spotLight
        ref={keyLightRef}
        position={[3.5, 6.2, 4.2]}
        angle={0.5}
        penumbra={0.85}
        intensity={42}
        color="#F3DFC1"
        castShadow={!isMobile}
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
      />
      <pointLight position={[-3.5, 2.2, -2.5]} intensity={14} color="#C6A16B" />
      <pointLight position={[0, -1.8, 3.0]} intensity={8} color="#68442F" />

      <group ref={masterGroupRef}>
        {/* 1. Ceramic Cup Body */}
        <group ref={cupBodyRef}>
          <mesh geometry={cupGeo} castShadow={!isMobile} receiveShadow={!isMobile}>
            <meshStandardMaterial
              color="#261b16"
              roughness={0.24}
              metalness={0.18}
            />
          </mesh>
          {/* Champagne Gold Rim Accent */}
          <mesh position={[0, 1.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.985, 0.016, 12, isMobile ? 36 : 60]} />
            <meshStandardMaterial
              color="#C6A16B"
              metalness={0.92}
              roughness={0.2}
            />
          </mesh>
        </group>

        {/* 2. Separate Ceramic Handle */}
        <group ref={handleRef}>
          <mesh geometry={handleGeo} castShadow={!isMobile} receiveShadow={!isMobile}>
            <meshStandardMaterial
              color="#261b16"
              roughness={0.24}
              metalness={0.18}
            />
          </mesh>
        </group>

        {/* 3. Floating Saucer */}
        <group ref={saucerRef} position={[0, -0.05, 0]}>
          <mesh geometry={saucerGeo} castShadow={!isMobile} receiveShadow={!isMobile}>
            <meshStandardMaterial
              color="#201712"
              roughness={0.28}
              metalness={0.15}
            />
          </mesh>
          {/* Gold Trim on Saucer Lip */}
          <mesh position={[0, 0.22, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[1.66, 0.012, 10, isMobile ? 36 : 60]} />
            <meshStandardMaterial
              color="#C6A16B"
              metalness={0.92}
              roughness={0.22}
            />
          </mesh>
        </group>

        {/* 4 & 5. Dark Espresso Liquid + Golden Crema + Splash Crown */}
        <EspressoLiquidAssembly
          liquidGroupRef={liquidGroupRef}
          splashRingRef={splashRingRef}
          cremaRef={cremaRef}
          waveUniforms={waveUniforms}
          isMobile={isMobile}
        />

        {/* 6. Floating Roasted Coffee Beans */}
        <group ref={beansGroupRef}>
          {beanConfigs.map((cfg) => (
            <group key={cfg.id} position={cfg.basePos}>
              <CoffeeBean scale={cfg.scale} rotation={cfg.rot} isMobile={isMobile} />
            </group>
          ))}
        </group>

        {/* 7. Suspended Coffee & Crema Droplets */}
        <group ref={dropletsGroupRef} visible={false}>
          {dropletConfigs.map((cfg) => (
            <mesh key={cfg.id} position={cfg.originPos}>
              <sphereGeometry args={[1, 10, 8]} />
              <meshStandardMaterial
                color={cfg.isGoldenCrema ? '#c88d4c' : '#2c1409'}
                roughness={0.12}
                metalness={0.12}
              />
            </mesh>
          ))}
        </group>

        {/* 8. Rising Steam Wisps */}
        <SteamParticles intensityRef={steamIntensityRef} count={isMobile ? 10 : 18} />

        {/* 9. Subtle Ambient Gold Dust */}
        <AmbientGoldParticles count={isMobile ? 40 : 90} />
      </group>

      {/* Soft zero-overhead studio floor shadow */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.75, 0]}>
        <circleGeometry args={[3.2, 48]} />
        <meshBasicMaterial
          color="#080504"
          transparent
          opacity={0.45}
          depthWrite={false}
        />
      </mesh>
    </>
  );
}
