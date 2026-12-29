import * as THREE from 'three';

function createBench(scene, x, z, rotation = 0) {
  const bench = new THREE.Group();

  const woodMaterial = new THREE.MeshStandardMaterial({
    color: 0x79543b
  });

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: 0x343a3e,
    metalness: 0.5,
    roughness: 0.5
  });

  // Seat
  const seat = new THREE.Mesh(
    new THREE.BoxGeometry(5, 0.25, 1.5),
    woodMaterial
  );

  seat.position.y = 1.2;
  bench.add(seat);

  // Backrest
  const back = new THREE.Mesh(
    new THREE.BoxGeometry(5, 1.5, 0.25),
    woodMaterial
  );

  back.position.set(0, 2, -0.65);
  bench.add(back);

  // Legs
  for (const side of [-1, 1]) {
    const leg = new THREE.Mesh(
      new THREE.BoxGeometry(0.3, 1.2, 0.3),
      metalMaterial
    );

    leg.position.set(side * 2, 0.6, 0);
    bench.add(leg);
  }

  bench.position.set(x, 0, z);
  bench.rotation.y = rotation;

  scene.add(bench);

  return bench;
}

export { createBench };
