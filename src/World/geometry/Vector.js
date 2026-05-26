import {
  Vector3,
  BufferGeometry,
  BufferAttribute,
  PointsMaterial,
  Points,
  ArrowHelper,
  Color,
} from "three";

const positionPoint = new Vector3(0, 0, 0);

function createPoint(initialPosition) {
  const pointGeometry = new BufferGeometry();
  const positions = new Float32Array([0, 0, 0]);
  pointGeometry.setAttribute("position", new BufferAttribute(positions, 3));

  // Material
  const pointMaterial = new PointsMaterial({
    color: "Olive",
    size: 10,
    sizeAttenuation: false,
  });

  // Mesh
  const pointMesh = new Points(pointGeometry, pointMaterial);

  pointMesh.position.copy(initialPosition);
  pointMesh.tick = function (delta) {
    // Future logic here:
    // this.rotation.y += delta;
  };

  return pointMesh;
}

function createVectorArrow(startPosition, endPosition, color = "red") {
  const direction = endPosition.clone().sub(startPosition);
  const length = direction.length();

  // Normalize vector
  const normalizedDirection = direction.normalize();

  const arrowHelper = new ArrowHelper(
    normalizedDirection,
    startPosition,
    length,
    new Color(color),
    length * 0.05,
    length * 0.02,
  );

  arrowHelper.tick = function (delta) {
    /* static vector */
  };

  return arrowHelper;
}

export { createPoint, positionPoint, createVectorArrow };
