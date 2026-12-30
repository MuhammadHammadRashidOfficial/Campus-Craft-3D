import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

function setupWalkMode(camera, controls, renderer, canMoveTo) {
  const walkControls = new PointerLockControls(
    camera,
    renderer.domElement
  );

  const walkButton = document.querySelector('#walk-button');
  const walkInstructions = document.querySelector('#walk-instructions');

  const keys = {
    forward: false,
    backward: false,
    left: false,
    right: false
  };

  let walkMode = false;

  const savedCameraPosition = camera.position.clone();
  const savedTarget = controls.target.clone();

  // Enter and exit Walk Mode
  walkButton.addEventListener('click', () => {
    if (!walkMode) {
      savedCameraPosition.copy(camera.position);
      savedTarget.copy(controls.target);

      camera.position.set(0, 2, 75);
      camera.lookAt(0, 2, 0);

      controls.enabled = false;
      walkMode = true;

      walkButton.textContent = 'Exit Walk Mode';
      walkInstructions.style.display = 'block';

      walkControls.lock();
    } else {
      walkControls.unlock();
    }
  });

  // Handle pointer lock
  walkControls.addEventListener('lock', () => {
    walkInstructions.style.display = 'block';
  });

  walkControls.addEventListener('unlock', () => {
    walkMode = false;

    keys.forward = false;
    keys.backward = false;
    keys.left = false;
    keys.right = false;

    camera.position.copy(savedCameraPosition);
    controls.target.copy(savedTarget);
    controls.enabled = true;

    walkButton.textContent = 'Enter Walk Mode';
    walkInstructions.style.display = 'none';
  });

  // Keyboard controls
  document.addEventListener('keydown', (event) => {
    if (!walkMode) return;

    switch (event.code) {
      case 'KeyW': keys.forward = true; break;
      case 'KeyS': keys.backward = true; break;
      case 'KeyA': keys.left = true; break;
      case 'KeyD': keys.right = true; break;
    }
  });

  document.addEventListener('keyup', (event) => {
    switch (event.code) {
      case 'KeyW': keys.forward = false; break;
      case 'KeyS': keys.backward = false; break;
      case 'KeyA': keys.left = false; break;
      case 'KeyD': keys.right = false; break;
    }
  });

  // Movement and collision detection
  function updateWalkMode(delta) {
    if (!walkMode || !walkControls.isLocked) return;

    const speed = 18;
    const movement = speed * delta;

    const oldPosition = camera.position.clone();

    if (keys.forward) walkControls.moveForward(movement);
    if (keys.backward) walkControls.moveForward(-movement);
    if (keys.left) walkControls.moveRight(-movement);
    if (keys.right) walkControls.moveRight(movement);

    if (!canMoveTo(camera.position)) {
      camera.position.x = oldPosition.x;
      camera.position.z = oldPosition.z;
    }

    camera.position.y = 2;
  }

  return {
    update: updateWalkMode,
    isActive: () => walkMode
  };
}

export { setupWalkMode };
