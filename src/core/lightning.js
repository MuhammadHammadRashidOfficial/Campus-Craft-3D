import * as THREE from 'three';

function createLighting(scene) {
  const ambientLight = new THREE.HemisphereLight(
    0xffffff,
    0x8b987c,
    2
  );
  scene.add(ambientLight);

  const sunlight = new THREE.DirectionalLight(0xffffff, 3);
  sunlight.position.set(80, 120, 60);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(2048, 2048);
  scene.add(sunlight);
}

export { createLighting };
