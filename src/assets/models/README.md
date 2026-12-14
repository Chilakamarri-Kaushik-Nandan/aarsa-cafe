# 3D Models Directory

The Stage 2 3D Exploded Coffee Cup Intro (`src/animations/CoffeeScene.jsx`) uses custom procedural Three.js geometries (`LatheGeometry` for cup body and saucer, `TubeGeometry` for handle, sculpted coffee beans, custom GLSL shader espresso liquid, golden crema, and splash crown) so it loads reliably with zero external `.glb`/`.gltf` dependencies.

If you wish to swap in custom `.glb` models later, place them in this directory (`src/assets/models/`) and load them via `@react-three/drei`'s `useGLTF`.
