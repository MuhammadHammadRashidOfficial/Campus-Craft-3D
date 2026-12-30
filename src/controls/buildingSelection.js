
import * as THREE from 'three';

function setupBuildingSelection(camera, renderer, buildings) {
  const raycaster = new THREE.Raycaster();
  const mouse = new THREE.Vector2();

  let selectedBuilding = null;

  const buildingName = document.querySelector('#building-name');
  const buildingDescription = document.querySelector('#building-description');
  const buildingFloors = document.querySelector('#building-floors');

  function selectBuilding(building) {
    // Reset previous selection
    if (selectedBuilding) {
      selectedBuilding.traverse((object) => {
        if (object.isMesh && object.material.emissive) {
          object.material.emissive.setHex(0x000000);
        }
      });
    }

    selectedBuilding = building;

    // Empty space clicked
    if (!building) {
      buildingName.textContent = 'Campus Explorer';
      buildingDescription.textContent =
        'Select a building to explore its details.';
      buildingFloors.textContent = '';
      return;
    }

    // Highlight selected building
    building.traverse((object) => {
      if (object.isMesh && object.material.emissive) {
        object.material.emissive.setHex(0x554400);
      }
    });

    // Update information panel
    buildingName.textContent = building.userData.name;
    buildingDescription.textContent =
      building.userData.description;

    buildingFloors.textContent =
      `Floors: ${building.userData.floors}`;
  }

  renderer.domElement.addEventListener('click', (event) => {
    const bounds = renderer.domElement.getBoundingClientRect();

    mouse.x =
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1;

    mouse.y =
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1;

    raycaster.setFromCamera(mouse, camera);

    const clickableObjects = [];

    buildings.forEach((building) => {
      building.traverse((object) => {
        if (object.isMesh) {
          clickableObjects.push(object);
        }
      });
    });

    const intersections = raycaster.intersectObjects(
      clickableObjects,
      false
    );

    if (intersections.length > 0) {
      const clickedBuilding = buildings.find((building) =>
        building.getObjectById(intersections[0].object.id)
      );

      selectBuilding(clickedBuilding);
    } else {
      selectBuilding(null);
    }
  });
}

export { setupBuildingSelection };
