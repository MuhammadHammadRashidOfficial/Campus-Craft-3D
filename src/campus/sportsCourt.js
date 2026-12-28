import * as THREE from 'three';

function createSportsCourt(scene) {
  const court = new THREE.Mesh(
    new THREE.BoxGeometry(42, 0.2, 25),
    new THREE.MeshStandardMaterial({
      color: 0x527d72
    })
  );

  court.position.set(60, 0.1, 65);
  court.receiveShadow = true;

  scene.add(court);

  return court;
}

export { createSportsCourt };
