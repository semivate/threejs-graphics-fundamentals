import {
  BufferAttribute,
  BufferGeometry,
  MeshBasicMaterial,
  Mesh,
  DoubleSide,
  Vector3,
} from "three";

class ConnectedSurface {
  constructor(point1, point2, point3, color = "PaleGoldenrod") {
    this.area = 0;

    const vertices = new Float32Array([
      point1.position.x,
      point1.position.y,
      point1.position.z,
      point2.position.x,
      point2.position.y,
      point2.position.z,
      point3.position.x,
      point3.position.y,
      point3.position.z,
    ]);
    const indices = new Uint16Array([0, 1, 2]);
    const geometry = new BufferGeometry();

    geometry.setIndex(new BufferAttribute(indices, 1));
    geometry.setAttribute("position", new BufferAttribute(vertices, 3));

    const material = new MeshBasicMaterial({
      color: color,
      opacity: 0.5,
      transparent: true,
      side: DoubleSide,
    });

    this.mesh = new Mesh(geometry, material);

    this.points = [point1, point2, point3];

    this.calculateArea();
  }

  calculateArea() {
    const A = this.points[0].position;
    const B = this.points[1].position;
    const C = this.points[2].position;

    const vectorAB = B.clone().sub(A); // Vector AB = B - A
    const vectorAC = C.clone().sub(A); // Vector AC = C - A

    // Three.js V.cross(W) performs V = V x W
    const crossProduct = vectorAB.cross(vectorAC);

    // Magnitude (length) of the cross product is the parallelogram area.
    // Triangle area is half of that.
    const area = 0.5 * crossProduct.length();

    this.area = area;
    return area;
  }

  setColor(newColor) {
    this.mesh.material.color.set(newColor);
  }

  tick(delta) {
    const positions = this.mesh.geometry.attributes.position.array;

    positions[0] = this.points[0].position.x;
    positions[1] = this.points[0].position.y;
    positions[2] = this.points[0].position.z;

    positions[3] = this.points[1].position.x;
    positions[4] = this.points[1].position.y;
    positions[5] = this.points[1].position.z;

    positions[6] = this.points[2].position.x;
    positions[7] = this.points[2].position.y;
    positions[8] = this.points[2].position.z;

    this.mesh.geometry.attributes.position.needsUpdate = true;

    this.calculateArea();
  }
}

export { ConnectedSurface };
