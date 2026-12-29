import * as THREE from 'three';

const pathwayMaterial = new THREE.MeshStandardMaterial({
  color: 0xd8c8ae,
  roughness: 0.95
});

function createPath(scene, width, depth, x, z) {
  const path = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.25, depth),
    pathwayMaterial
  );

  path.position.set(x, 0.14, z);
  path.receiveShadow = true;

  scene.add(path);

  return path;
}

export { createPath };
