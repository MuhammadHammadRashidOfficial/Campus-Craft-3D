
import * as THREE from 'three';

function createCampusGate(scene, x, z, rotation) {
  const gate = new THREE.Group();

  const gateMaterial = new THREE.MeshStandardMaterial({
    color: 0x343f42,
    metalness: 0.65,
    roughness: 0.4
  });

  const gateAccentMaterial = new THREE.MeshStandardMaterial({
    color: 0x9b805c,
    roughness: 0.7
  });

  const gatePillarMaterial = new THREE.MeshStandardMaterial({
    color: 0xd8c8ae,
    roughness: 0.9
  });

  // Two entrance pillars
  for (const side of [-1, 1]) {
    const pillar = new THREE.Mesh(
      new THREE.BoxGeometry(2.5, 7, 2.5),
      gatePillarMaterial
    );

    pillar.position.set(side * 10, 3.5, 0);
    pillar.castShadow = true;
    pillar.receiveShadow = true;
    gate.add(pillar);

    // Decorative pillar caps
    const cap = new THREE.Mesh(
      new THREE.BoxGeometry(3, 0.5, 3),
      gateAccentMaterial
    );

    cap.position.set(side * 10, 7.25, 0);
    gate.add(cap);
  }

  // Overhead entrance beam
  const beam = new THREE.Mesh(
    new THREE.BoxGeometry(23, 1, 2.5),
    gateAccentMaterial
  );

  beam.position.set(0, 7.7, 0);
  gate.add(beam);

  // Entrance sign
  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(13, 1.5, 0.35),
    gateMaterial
  );

  sign.position.set(0, 7.7, 1.45);
  gate.add(sign);

  // Animated gate leaves
  const gateLeaves = [];

  for (const side of [-1, 1]) {
    const hinge = new THREE.Group();
    hinge.position.set(side * 10, 0, -1.8);

    const leaf = new THREE.Mesh(
      new THREE.BoxGeometry(10, 4, 0.25),
      gateMaterial
    );

    leaf.position.set(-side * 5, 2, 0);
    hinge.add(leaf);

    // Horizontal metal bars
    for (let i = 0; i < 4; i++) {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(10, 0.12, 0.15),
        gateAccentMaterial
      );

      bar.position.set(-side * 5, 0.8 + i * 0.8, 0);
      hinge.add(bar);
    }

    gate.add(hinge);

    hinge.userData.side = side;
    hinge.userData.targetRotation = 0;

    gateLeaves.push(hinge);
  }

  gate.userData.leaves = gateLeaves;
  gate.userData.isOpen = false;

  gate.position.set(x, 0, z);
  gate.rotation.y = rotation;

  gate.traverse((object) => {
    if (object.isMesh) {
      object.castShadow = true;
      object.receiveShadow = true;
    }
  });

  scene.add(gate);

  return gate;
}

function updateGateAnimations(campusGates) {
  campusGates.forEach((gate) => {
    gate.userData.leaves.forEach((hinge) => {
      hinge.rotation.y +=
        (hinge.userData.targetRotation - hinge.rotation.y) * 0.08;
    });
  });
}

export { createCampusGate, updateGateAnimations };
