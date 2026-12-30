import * as THREE from 'three';

function createAcademicBuilding(width, height, depth, color, x, z, floors, scene) {
  const building = new THREE.Group();

  const wallMaterial = new THREE.MeshStandardMaterial({
    color,
    roughness: 0.85
  });

  const trimMaterial = new THREE.MeshStandardMaterial({
    color: 0xe8d7bd,
    roughness: 0.8
  });

  const windowMaterial = new THREE.MeshStandardMaterial({
    color: 0x294e63,
    roughness: 0.25,
    metalness: 0.25
  });

  // Main building structure
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(width, height, depth),
    wallMaterial
  );

  body.position.y = height / 2;
  body.castShadow = true;
  body.receiveShadow = true;
  building.add(body);

  const floorHeight = height / floors;

  // Horizontal floor bands
  for (let i = 0; i <= floors; i++) {
    const band = new THREE.Mesh(
      new THREE.BoxGeometry(width + 0.8, 0.35, depth + 0.8),
      trimMaterial
    );

    band.position.y = i * floorHeight;
    building.add(band);
  }

  // Windows on front and back
  const spacing = 4.5;
  const windowWidth = 2.2;
  const windowHeight = 2.2;
  const windowsPerFloor = Math.floor(width / spacing) - 1;

  for (let floor = 0; floor < floors; floor++) {
    const y = floor * floorHeight + floorHeight / 2;

    for (let i = 0; i < windowsPerFloor; i++) {
      const windowX = (i - (windowsPerFloor - 1) / 2) * spacing;

      for (const side of [-1, 1]) {
        const window = new THREE.Mesh(
          new THREE.BoxGeometry(windowWidth, windowHeight, 0.18),
          windowMaterial
        );

        window.position.set(windowX, y, side * (depth / 2 + 0.12));
        building.add(window);

        const frame = new THREE.Mesh(
          new THREE.BoxGeometry(windowWidth + 0.3, windowHeight + 0.3, 0.15),
          trimMaterial
        );

        frame.position.set(windowX, y, side * (depth / 2 + 0.04));
        building.add(frame);

        window.position.z = side * (depth / 2 + 0.14);
      }
    }
  }

  // Main entrance
  const entrance = new THREE.Mesh(
    new THREE.BoxGeometry(5, 5, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x49372d })
  );

  entrance.position.set(0, 2.5, depth / 2 + 0.45);
  building.add(entrance);

  // Entrance canopy
  const canopy = new THREE.Mesh(
    new THREE.BoxGeometry(10, 0.7, 5),
    trimMaterial
  );

  canopy.position.set(0, 5.2, depth / 2 + 1.8);
  canopy.castShadow = true;
  building.add(canopy);

  // Rooftop parapet
  const roof = new THREE.Mesh(
    new THREE.BoxGeometry(width + 1, 1.2, depth + 1),
    wallMaterial
  );

  roof.position.y = height + 0.6;
  building.add(roof);

  // Rooftop central structure
  const rooftopRoom = new THREE.Mesh(
    new THREE.BoxGeometry(width * 0.25, 3, depth * 0.35),
    wallMaterial
  );

  rooftopRoom.position.set(0, height + 2.7, 0);
  rooftopRoom.castShadow = true;
  building.add(rooftopRoom);

  building.position.set(x, 0, z);

  building.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  scene.add(building);

  return building;
}

export { createAcademicBuilding };
