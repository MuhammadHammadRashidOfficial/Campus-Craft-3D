import * as THREE from 'three';

function createCafe(scene) {
  const cafe = new THREE.Group();

  const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0xc9b69b,
    roughness: 0.8
  });

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x719eaf,
    metalness: 0.25,
    roughness: 0.2
  });

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0x79583d,
    roughness: 0.8
  });

  const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x343d40,
    roughness: 0.6
  });

  // Main cafe structure
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(26, 10, 19),
    wallMaterial
  );
  body.position.y = 5;
  cafe.add(body);

  // Large front glass windows
  const frontGlass = new THREE.Mesh(
    new THREE.BoxGeometry(22, 6, 0.3),
    glassMaterial
  );
  frontGlass.position.set(0, 4.8, 9.65);
  cafe.add(frontGlass);

  // Window frames
  for (let x = -10; x <= 10; x += 5) {
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.25, 6.5, 0.4),
      darkMaterial
    );
    frame.position.set(x, 4.8, 9.9);
    cafe.add(frame);
  }

  // Timber canopy
  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(30, 0.5, 5),
    woodMaterial
  );
  canopy.position.set(0, 8.5, 11);
  cafe.add(canopy);

  // Roof
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(27, 0.7, 20),
    darkMaterial
  );
  roof.position.y = 10.35;
  cafe.add(roof);

  // Entrance
  const entrance = new THREE.Mesh(
    new THREE.BoxGeometry(5, 4, 0.4),
    darkMaterial
  );
  entrance.position.set(0, 2, 9.8);
  cafe.add(entrance);

  // Cafe signboard
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(10, 1.2, 0.4),
    woodMaterial
  );
  sign.position.set(0, 8, 10);
  cafe.add(sign);

  // Position cafe
  cafe.position.set(-55, 0, -45);

  cafe.userData.name = 'University Cafe';
  cafe.userData.description =
    'Campus cafe and student dining facility';
  cafe.userData.floors = 2;

  cafe.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  scene.add(cafe);

  return cafe;
}

export { createCafe };
