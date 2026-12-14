import * as THREE from 'three';

/**
 * Creates a procedural soft radial texture for steam wisps and ambient dust.
 */
export function createSoftGlowTexture(innerColor = 'rgba(255,255,255,1)', outerColor = 'rgba(255,255,255,0)') {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  const grad = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  grad.addColorStop(0, innerColor);
  grad.addColorStop(0.45, innerColor.replace(/[\d.]+\)$/, '0.35)'));
  grad.addColorStop(1, outerColor);

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates LatheGeometry points for a luxury thick-walled ceramic espresso cup.
 * Inner cavity accommodates the espresso liquid cleanly.
 */
export function createCupLathePoints() {
  return [
    new THREE.Vector2(0.0, 0.0),
    new THREE.Vector2(0.56, 0.0),
    new THREE.Vector2(0.64, 0.08),
    new THREE.Vector2(0.84, 0.45),
    new THREE.Vector2(0.98, 0.98),
    new THREE.Vector2(1.03, 1.38),
    new THREE.Vector2(1.04, 1.48),
    // Rounded drinking lip
    new THREE.Vector2(1.0, 1.52),
    new THREE.Vector2(0.95, 1.51),
    new THREE.Vector2(0.92, 1.46),
    // Inner wall sloping down
    new THREE.Vector2(0.88, 1.05),
    new THREE.Vector2(0.74, 0.52),
    new THREE.Vector2(0.52, 0.18),
    new THREE.Vector2(0.0, 0.15),
  ];
}

/**
 * Generates LatheGeometry points for the matching ceramic saucer.
 */
export function createSaucerLathePoints() {
  return [
    new THREE.Vector2(0.0, -0.11),
    new THREE.Vector2(0.62, -0.11),
    new THREE.Vector2(0.76, -0.07),
    new THREE.Vector2(1.38, 0.06),
    new THREE.Vector2(1.66, 0.17),
    new THREE.Vector2(1.72, 0.21),
    new THREE.Vector2(1.68, 0.24),
    new THREE.Vector2(1.61, 0.21),
    new THREE.Vector2(1.25, 0.09),
    new THREE.Vector2(0.68, -0.01),
    new THREE.Vector2(0.58, -0.03),
    new THREE.Vector2(0.0, -0.03),
  ];
}

/**
 * Generates an organic, sculpted ceramic handle curve.
 */
export function createHandleCurve() {
  return new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.92, 1.24, 0),
    new THREE.Vector3(1.32, 1.28, 0),
    new THREE.Vector3(1.52, 0.96, 0),
    new THREE.Vector3(1.36, 0.54, 0),
    new THREE.Vector3(0.82, 0.42, 0),
  ]);
}

/**
 * Generates seeded deterministic positions for coffee beans and droplets
 * so layout is artistically balanced on every render.
 */
export function generateBeanConfigs(count = 22) {
  const configs = [];
  for (let i = 0; i < count; i += 1) {
    const t = i / count;
    const angle = t * Math.PI * 2 * 2.1 + 0.4;
    const baseRadius = 1.85 + ((i * 37) % 10) * 0.08;
    const baseY = -0.35 + (((i * 53) % 15) / 15) * 2.1;

    const explodeRadius = 2.6 + ((i * 29) % 10) * 0.16;
    const explodeY = -0.7 + (((i * 61) % 17) / 17) * 3.4;

    configs.push({
      id: i,
      basePos: [
        Math.cos(angle) * baseRadius,
        baseY,
        Math.sin(angle) * baseRadius,
      ],
      explodePos: [
        Math.cos(angle + 0.35) * explodeRadius,
        explodeY,
        Math.sin(angle + 0.35) * explodeRadius,
      ],
      rot: [(i * 1.1) % Math.PI, (i * 0.7) % Math.PI, (i * 1.7) % Math.PI],
      scale: 0.11 + ((i * 13) % 5) * 0.016,
      orbitSpeed: 0.25 + ((i * 7) % 5) * 0.06,
    });
  }
  return configs;
}

export function generateDropletConfigs(count = 30) {
  const configs = [];
  for (let i = 0; i < count; i += 1) {
    const angle = (i / count) * Math.PI * 2 + (i % 3) * 0.22;
    const arcHeight = 1.45 + Math.sin(i * 1.7) * 0.95 + ((i % 4) * 0.22);
    const radius = 0.75 + ((i * 19) % 12) * 0.15;

    configs.push({
      id: i,
      originPos: [
        Math.cos(angle) * 0.28,
        1.15,
        Math.sin(angle) * 0.28,
      ],
      explodePos: [
        Math.cos(angle) * radius,
        arcHeight,
        Math.sin(angle) * radius,
      ],
      scale: 0.035 + ((i * 11) % 6) * 0.012,
      stretchY: 1.15 + ((i * 7) % 4) * 0.18,
      isGoldenCrema: i % 4 === 0,
    });
  }
  return configs;
}

export const INTRO_PHASES = [
  { id: 'A', label: 'Awakening', start: 0, end: 1.8 },
  { id: 'B', label: 'The Vessel', start: 1.8, end: 4.2 },
  { id: 'C', label: 'Suspension', start: 4.2, end: 7.4 },
  { id: 'D', label: 'Equilibrium', start: 7.4, end: 10.0 },
  { id: 'E', label: 'Reassembly', start: 10.0, end: 13.0 },
  { id: 'F', label: 'Every Cup Tells a Story', start: 13.0, end: 14.6 },
];
