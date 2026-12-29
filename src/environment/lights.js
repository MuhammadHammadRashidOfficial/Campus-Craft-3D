import * as THREE from 'three';

function createOutdoorLight(scene, x, z) {
  const lamp = new THREE.Group();

  const poleMaterial = new THREE.MeshStandardMaterial({
    color: 0x343a40,
    metalness: 0.6,
    roughness: 0.4
  });

  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.12, 0.18, 6, 10),
    poleMaterial
  );

  pole.position.y = 3;
  lamp.add(pole);

  const lightHead = new THREE.Mesh(
    new THREE.SphereGeometry(0.55, 12, 8),
    new THREE.MeshStandardMaterial({
      color: 0xffe3a0,
      emissive: 0xffc66b,
      emissiveIntensity: 1
    })
  );

  lightHead.position.y = 6.1;
  lamp.add(lightHead);

  const pointLight = new THREE.PointLight(0xffd99a, 2, 16);
  pointLight.position.y = 5.8;
  lamp.add(pointLight);

  lamp.position.set(x, 0, z);
  scene.add(lamp);

  return lamp;
}

export { createOutdoorLight };
