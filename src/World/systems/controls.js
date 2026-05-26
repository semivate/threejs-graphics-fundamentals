import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

function createControls(camera, canvas) {
  const controls = new OrbitControls(camera, canvas);

  controls.enableDamping = false;
  controls.target.set(0, 0, 0);
  controls.tick = () => controls.update();

  // XY Plane (Front View)
  controls.focusXY = (distance = 10) => {
    camera.position.set(0, 0, distance);
    controls.target.set(0, 0, 0);
    controls.update();
  };

  // XZ Plane (Top View)
  controls.focusXZ = (distance = 10) => {
    camera.position.set(0, distance, 0);
    controls.target.set(0, 0, 0);
    controls.update();
  };

  // YZ Plane (Side View)
  controls.focusYZ = (distance = 10) => {
    camera.position.set(distance, 0, 0);
    controls.target.set(0, 0, 0);
    controls.update();
  };

  controls.update();

  return controls;
}

export { createControls };
