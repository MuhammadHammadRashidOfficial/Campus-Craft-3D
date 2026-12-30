import * as THREE from 'three';

function createLibrary(scene) {
  const library = new THREE.Group();

  const wallMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8c8ae,
    roughness: 0.8
  });

  const glassMaterial = new THREE.MeshStandardMaterial({
    color: 0x719eaf,
    metalness: 0.25,
    roughness: 0.2,
    transparent: true,
    opacity: 0.8
  });

  const trimMaterial = new THREE.MeshStandardMaterial({
    color: 0x454e50,
    roughness: 0.5
  });

  // Main building structure
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(34, 17, 25),
    wallMaterial
  );
  body.position.y = 8.5;
  library.add(body);

  // Large front glass facade
  const facade = new THREE.Mesh(
    new THREE.BoxGeometry(25, 13, 0.3),
    glassMaterial
  );
  facade.position.set(0, 8.5, 12.65);
  library.add(facade);

  // Vertical facade divisions
  for (let x = -10; x <= 10; x += 5) {
    const frame = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 13.5, 0.5),
      trimMaterial
    );
    frame.position.set(x, 8.5, 12.9);
    library.add(frame);
  }

  // Horizontal floor divisions
  for (const y of [4.5, 8.5, 12.5]) {
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(34.5, 0.35, 25.5),
      trimMaterial
    );
    band.position.y = y;
    library.add(band);
  }

  // Main entrance
  const entrance = new THREE.Mesh(
    new THREE.BoxGeometry(7, 4, 0.8),
    trimMaterial
  );
  entrance.position.set(0, 2, 13);
  library.add(entrance);

  // Entrance canopy
  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(12, 0.5, 5),
    trimMaterial
  );
  canopy.position.set(0, 4.5, 14);
  library.add(canopy);

  // Roof parapet
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(35, 0.8, 26),
    trimMaterial
  );
  roof.position.y = 17.4;
  library.add(roof);

  // Position library
  library.position.set(55, 0, -45);

  library.userData.name = 'Central University Library';
  library.userData.description =
    'University library and learning resource centre';
  library.userData.floors = 3;

  library.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  scene.add(library);

  return library;
}

export { createLibrary };
