import {
  LineBasicMaterial,
  Line,
  BufferGeometry,
  BufferAttribute,
} from "three";

class ConnectiveLine {
  constructor(startMesh, endMesh, color = "DarkKhaki") {
    this.startMesh = startMesh;
    this.endMesh = endMesh;

    const startPosition = startMesh.position;
    const endPosition = endMesh.position;

    const points = [
      startPosition.x,
      startPosition.y,
      startPosition.z,
      endPosition.x,
      endPosition.y,
      endPosition.z,
    ];

    this.geometry = new BufferGeometry();
    this.geometry.setAttribute(
      "position",
      new BufferAttribute(new Float32Array(points), 3),
    );

    const lineMaterial = new LineBasicMaterial({ color: color, linewidth: 3 });

    this.mesh = new Line(this.geometry, lineMaterial);

    this.positions = this.geometry.attributes.position.array;
  }

  setColor(newColor) {
    this.mesh.material.color.set(newColor);
  }

  tick(delta) {
    this.updateGeometry();
  }

  updateGeometry() {
    const newStartPos = this.startMesh.position;
    const newEndPos = this.endMesh.position;

    this.positions[0] = newStartPos.x;
    this.positions[1] = newStartPos.y;
    this.positions[2] = newStartPos.z;

    this.positions[3] = newEndPos.x;
    this.positions[4] = newEndPos.y;
    this.positions[5] = newEndPos.z;

    this.geometry.attributes.position.needsUpdate = true;
  }
}

export { ConnectiveLine };
