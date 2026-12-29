import * as THREE from 'three';

function createTree(scene, x, z, scale = 1) {
  const tree = new THREE.Group();

  // Tree trunk
  const trunk = new THREE.Mesh(
    new THREE.CylinderGeometry(
      0.35 * scale,
      0.5 * scale,
      3 * scale,
      8
    ),
    new THREE.MeshStandardMaterial({ color: 0x765039 })
  );

  trunk.position.y = 1.5 * scale;
  trunk.castShadow = true;
  tree.add(trunk);

  // Tree leaves
  const leaves = new THREE.Mesh(
    new THREE.SphereGeometry(2 * scale, 10, 8),
    new THREE.MeshStandardMaterial({ color: 0x547a48 })
  );

  leaves.position.y = 4 * scale;
  leaves.castShadow = true;
  tree.add(leaves);

  tree.position.set(x, 0, z);
  scene.add(tree);

  return tree;
}

export { createTree };
