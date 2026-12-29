import * as THREE from 'three';

function createGarden(scene, width, depth, x, z, height = 0.18) {
  const garden = new THREE.Mesh(
    new THREE.BoxGeometry(width, 0.35, depth),
    new THREE.MeshStandardMaterial({
      color: 0x627e4c,
      roughness: 1
    })
  );

  garden.position.set(x, height, z);
  garden.receiveShadow = true;
  scene.add(garden);

  return garden;
}

export { createGarden };
