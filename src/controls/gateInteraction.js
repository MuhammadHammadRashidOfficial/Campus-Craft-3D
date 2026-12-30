
import * as THREE from 'three';

function setupGateInteraction(camera, renderer, campusGates) {
  const gateRaycaster = new THREE.Raycaster();
  const gatePointer = new THREE.Vector2();

  const clickableGateObjects = [];

  campusGates.forEach((gate) => {
    gate.traverse((object) => {
      if (object.isMesh) {
        clickableGateObjects.push(object);
      }
    });
  });

  renderer.domElement.addEventListener('click', (event) => {
    const bounds = renderer.domElement.getBoundingClientRect();

    gatePointer.x =
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1;

    gatePointer.y =
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1;

    gateRaycaster.setFromCamera(gatePointer, camera);

    const intersections = gateRaycaster.intersectObjects(
      clickableGateObjects,
      false
    );

    if (intersections.length === 0) return;

    const clickedGate = campusGates.find((gate) =>
      gate.getObjectById(intersections[0].object.id)
    );

    if (!clickedGate) return;

    clickedGate.userData.isOpen = !clickedGate.userData.isOpen;

    clickedGate.userData.leaves.forEach((hinge) => {
      hinge.userData.targetRotation = clickedGate.userData.isOpen
        ? -hinge.userData.side * Math.PI / 2
        : 0;
    });
  });
}

export { setupGateInteraction };
