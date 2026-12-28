import * as THREE from 'three';

const boundaryMaterial = new THREE.MeshStandardMaterial({
  color: 0xd8c8ae,
  roughness: 0.9
});

function createBoundaryWall(scene, width, depth, x, z) {
  const wall = new THREE.Mesh(
    new THREE.BoxGeometry(width, 5, depth),
    boundaryMaterial
  );

  wall.position.set(x, 2.5, z);
  wall.castShadow = true;
  wall.receiveShadow = true;

  scene.add(wall);

  return wall;
}

function createCampusBoundary(scene) {
  const boundarySize = 200;
  const gateWidth = 20;
  const wallSegmentLength = (boundarySize - gateWidth) / 2;
  const wallOverlap = 2;

  // Front and back walls
  for (const z of [-100, 100]) {
    createBoundaryWall(
      scene,
      wallSegmentLength + wallOverlap,
      2,
      -50,
      z
    );

    createBoundaryWall(
      scene,
      wallSegmentLength + wallOverlap,
      2,
      50,
      z
    );
  }

  // Left and right walls
  for (const x of [-100, 100]) {
    createBoundaryWall(
      scene,
      2,
      wallSegmentLength + wallOverlap,
      x,
      -50
    );

    createBoundaryWall(
      scene,
      2,
      wallSegmentLength + wallOverlap,
      x,
      50
    );
  }
}

export { createCampusBoundary };
