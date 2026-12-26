import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

import './style.css';
import { scene } from './core/scene.js';
import { camera } from './core/camera.js';
import { createLighting } from './core/lightning.js';
import { createAcademicBuilding } from './buildings/academicBuilding.js';
import { createLibrary } from './buildings/library.js';
import { createCafe } from './buildings/cafe.js';
import { createTree } from './environment/trees.js';
import { createGarden } from './environment/gardens.js';
import { createBench } from './environment/benches.js';
import { createOutdoorLight } from './environment/lights.js';
import { createPath } from './environment/pathways.js';
import { createCampusBoundary } from './campus/boundary.js';
import { createCampusGate, updateGateAnimations } from './campus/gates.js';
import { createSportsCourt } from './campus/sportsCourt.js';
import { setupBuildingSelection } from './controls/buildingSelection.js';
import { canMoveTo } from './controls/collision.js';
import { setupWalkMode } from './controls/walkMode.js';
import { setupGateInteraction } from './controls/gateInteraction.js';

// Renderer
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

document.querySelector('#app').appendChild(renderer.domElement);

// Camera controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0, 0);
controls.minDistance = 20;
controls.maxDistance = 350;
controls.maxPolarAngle = Math.PI / 2.05;

const walkModeController = setupWalkMode(
  camera,
  controls,
  renderer,
  canMoveTo
);

createLighting(scene);

// Campus ground
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(220, 220),
  new THREE.MeshStandardMaterial({
    color: 0x899b72,
    roughness: 1
  })
);

ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Main academic building

const mainBuilding = createAcademicBuilding(
  65, 22, 24, 0xb76e4f, 0, -45, 3, scene
);
mainBuilding.userData.name = 'Main Academic Block';
mainBuilding.userData.description =
  'Main academic facility housing classrooms and university departments';
mainBuilding.userData.floors = 3;

// Secondary academic building
const secondaryBuilding = createAcademicBuilding(
  38, 16, 20, 0xc28b68, -55, 5, 2, scene
);
secondaryBuilding.userData.name = 'Secondary Academic Block';
secondaryBuilding.userData.description =
  'Academic facility for classrooms and student activities';
secondaryBuilding.userData.floors = 2;

// Department building
const departmentBuilding = createAcademicBuilding(
  35, 14, 20, 0xd0a078, 52, 5, 2, scene
);
departmentBuilding.userData.name = 'Department Block';
departmentBuilding.userData.description =
  'Dedicated academic and departmental facility';
departmentBuilding.userData.floors = 2;

// Place trees around campus
[
  [-85, -55], [-75, -20], [-85, 15],
  [-85, 45], [-35, 35], [35, 35],
  [95, -40], [95, 0], [95, 55],
  [-30, 75], [25, 75], [85, 85]
].forEach(([x, z]) => createTree(scene, x, z, 1.3));

createGarden(scene, 24, 12, -28, 25);
createGarden(scene, 24, 12, 28, 25);

// CENTRAL STUDENT COURTYARD

// Large paved central plaza
const courtyardMaterial = new THREE.MeshStandardMaterial({
  color: 0xb9a98e,
  roughness: 0.95
});

const courtyardPlaza = new THREE.Mesh(
  new THREE.BoxGeometry(38, 0.3, 24),
  courtyardMaterial
);

courtyardPlaza.position.set(0, 0.22, 25);
courtyardPlaza.receiveShadow = true;
scene.add(courtyardPlaza);

// Raised landscaped islands
createGarden(scene, 9, 7, -12, 25, 0.42);
createGarden(scene, 9, 7, 12, 25, 0.42);

// Decorative courtyard trees
createTree(scene, -12, 25, 1.4);
createTree(scene, 12, 25, 1.4);

// Additional courtyard greenery
createShrub(-12, 21, 1.2);
createShrub(12, 21, 1.2);

createBench(scene, -15, 25, 0);
createBench(scene, 15, 25, Math.PI);
createBench(scene, -70, 20, Math.PI / 2);
createBench(scene, 70, 20, -Math.PI / 2);

createOutdoorLight(scene, -35, 35);
createOutdoorLight(scene, 35, 35);
createOutdoorLight(scene, -80, 70);
createOutdoorLight(scene, 80, 70);

createCampusBoundary(scene);

// Campus walls
const northGate = createCampusGate(scene, 0, -100, 0);
const southGate = createCampusGate(scene, 0, 100, Math.PI);
const westGate = createCampusGate(scene, -100, 0, -Math.PI / 2);
const eastGate = createCampusGate(scene, 100, 0, Math.PI / 2);

// Interactive campus gates
const campusGates = [
  northGate,
  southGate,
  westGate,
  eastGate
];

setupGateInteraction(camera, renderer, campusGates);

// ==========================================
// OUTER CAMPUS CIRCULATION LOOP
// ==========================================

// Northern section
createPath(scene, 180, 5, 0, -65);

// Southern section
createPath(scene, 180, 5, 0, 36);

// Western section
createPath(scene, 5, 101, -90, -14.5);

// Eastern section
createPath(scene, 5, 101, 90, -14.5);

// ==========================================
// INTERNAL EAST-WEST PEDESTRIAN SPINE
// ==========================================

createPath(scene, 180, 5, 0, -20);

// ==========================================
// CENTRAL NORTH-SOUTH CONNECTION
// ==========================================

createPath(scene, 7, 56, 0, 8);

// ==========================================
// MAIN ACADEMIC BLOCK ENTRANCE
// ==========================================

createPath(scene, 8, 13, 0, -26.5);

// ==========================================
// LIBRARY ENTRANCE
// ==========================================

createPath(scene, 8, 12.5, 55, -26.25);

// ==========================================
// CAFE ENTRANCE
// ==========================================

createPath(scene, 8, 15.5, -55, -27.75);

// ==========================================
// SECONDARY ACADEMIC BLOCK ENTRANCE
// ==========================================

createPath(scene, 8, 21, -55, 25.5);

// ==========================================
// DEPARTMENT BLOCK ENTRANCE
// ==========================================

createPath(scene, 8, 21, 52, 25.5);

// Sports court
createSportsCourt(scene);

// Grid helper
const grid = new THREE.GridHelper(
  220,
  22,
  0x89917e,
  0xb8bca9
);

grid.position.y = 0.025;

grid.material.transparent = true;
grid.material.opacity = 0.25;

scene.add(grid);


// Building selection and interaction

const libraryBuilding = createLibrary(scene);

// Library entrance plaza
const libraryPlaza = new THREE.Mesh(
  new THREE.BoxGeometry(42, 0.25, 18),
  new THREE.MeshStandardMaterial({
    color: 0xb8aa94,
    roughness: 0.9
  })
);

libraryPlaza.position.set(55, 0.13, -25);
libraryPlaza.receiveShadow = true;
scene.add(libraryPlaza);

// Decorative planters
createGarden(scene, 8, 5, 33, -25);
createGarden(scene, 8, 5, 77, -25);

const cafeBuilding = createCafe(scene);

// Two landscaped garden areas behind the cafe
createGarden(scene, 14, 12, -78, -75);
createGarden(scene, 14, 12, -32, -75);

// Trees around the cafe
createTree(scene, -85, -75, 1.3);
createTree(scene, -30, -75, 1.3);
createTree(scene, -82, -25, 1.2);
createTree(scene, -30, -25, 1.2);
createTree(scene, -55, -88, 1.4);

// Additional natural tree clusters around the cafe

// Western garden cluster
createTree(scene, -94, -72, 1.5);
createTree(scene, -88, -88, 1.1);
createTree(scene, -72, -85, 1.3);
createTree(scene, -93, -55, 1.0);

// Eastern garden cluster
createTree(scene, -24, -88, 1.4);
createTree(scene, -17, -73, 1.2);
createTree(scene, -37, -85, 1.0);
createTree(scene, -19, -55, 1.5);

// Trees around the cafe approach
createTree(scene, -76, -18, 1.3);
createTree(scene, -68, -12, 0.9);
createTree(scene, -38, -15, 1.4);
createTree(scene, -25, -24, 1.1);

// Additional background greenery
createTree(scene, -90, -40, 1.4);
createTree(scene, -15, -42, 1.3);

// Cafe garden shrubs and greenery

function createShrub(x, z, scale = 1) {
  const shrubGroup = new THREE.Group();

  const shrubMaterial = new THREE.MeshStandardMaterial({
    color: 0x426b43,
    roughness: 1
  });

  const shrub = new THREE.Mesh(
    new THREE.SphereGeometry(1, 8, 6),
    shrubMaterial
  );

  shrub.scale.set(
    1.2 * scale,
    0.65 * scale,
    1 * scale
  );

  shrub.position.y = 0.65 * scale;
  shrub.castShadow = true;
  shrubGroup.add(shrub);

  shrubGroup.position.set(x, 0, z);
  scene.add(shrubGroup);

  return shrubGroup;
}

// Western garden shrubs
createShrub(-92, -80, 1.1);
createShrub(-82, -84, 0.8);
createShrub(-95, -62, 1);
createShrub(-72, -78, 0.9);

// Eastern garden shrubs
createShrub(-21, -80, 1);
createShrub(-32, -88, 0.8);
createShrub(-15, -65, 1.1);
createShrub(-38, -78, 0.9);

// Cafe surroundings
createShrub(-75, -30, 0.9);
createShrub(-67, -16, 0.8);
createShrub(-39, -18, 1);
createShrub(-28, -32, 0.9);

function createFlowerBed(x, z, scale = 1) {
  const bed = new THREE.Group();

  const soilMaterial = new THREE.MeshStandardMaterial({
    color: 0x66513b,
    roughness: 1
  });

  const soil = new THREE.Mesh(
    new THREE.CylinderGeometry(
      2 * scale,
      2.2 * scale,
      0.25,
      12
    ),
    soilMaterial
  );

  soil.position.y = 0.13;
  bed.add(soil);

  const flowerColors = [
    0xe7a1a1,
    0xf0c65b,
    0xc18bd0,
    0xffffff
  ];

  const positions = [
    [-0.8, -0.5],
    [0.5, -0.8],
    [0.9, 0.4],
    [-0.5, 0.8],
    [0, 0],
    [0, -1.2],
    [-1.1, 0.1]
  ];

  positions.forEach(([px, pz], index) => {
    const flower = new THREE.Mesh(
      new THREE.SphereGeometry(0.22 * scale, 7, 6),
      new THREE.MeshStandardMaterial({
        color: flowerColors[index % flowerColors.length]
      })
    );

    flower.position.set(
      px * scale,
      0.55 * scale,
      pz * scale
    );

    flower.castShadow = true;
    bed.add(flower);
  });

  bed.position.set(x, 0, z);
  scene.add(bed);

  return bed;
}

// Cafe flower beds
createFlowerBed(-76, -55, 1.2);
createFlowerBed(-34, -55, 1.1);
createFlowerBed(-78, -92, 0.9);
createFlowerBed(-32, -92, 1);


const buildings = [
  mainBuilding,
  secondaryBuilding,
  departmentBuilding,
  libraryBuilding,
  cafeBuilding
];

setupBuildingSelection(camera, renderer, buildings);


// Compass orientation tracking
const compass = document.querySelector('#campus-compass');
const compassDirection = new THREE.Vector3();

function updateCompass() {
  camera.getWorldDirection(compassDirection);

  const heading = Math.atan2(
    compassDirection.x,
    -compassDirection.z
  );

  compass.style.transform = `rotate(${-heading}rad)`;
}


// Campus legend toggle
const legendToggle = document.querySelector('#legend-toggle');
const legendContent = document.querySelector('#legend-content');
const legendArrow = document.querySelector('#legend-arrow');

legendToggle.addEventListener('click', () => {
  legendContent.classList.toggle('collapsed');
  legendArrow.classList.toggle('collapsed');
});

let previousTime = performance.now();

// Animation
function animate() {
  requestAnimationFrame(animate);

  const currentTime = performance.now();
  const delta = Math.min((currentTime - previousTime) / 1000, 0.05);
  previousTime = currentTime;

  if (walkModeController.isActive()) {
    walkModeController.update(delta);
  } else {
    controls.update();
  }

  updateGateAnimations(campusGates);
  updateCompass();

  renderer.render(scene, camera);
}

animate();

// Responsive canvas
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);
});
