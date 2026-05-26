import { createCamera } from "./componets/camera.js";
import {
  createAxesHelper,
  createGridHelper,
  createCoordinateLabels,
  createPointLabel,
} from "./componets/helpers.js";
import { createLights } from "./componets/lights.js";
import { createScene } from "./componets/scene.js";

import {
  createPoint,
  positionPoint,
  createVectorArrow,
} from "./geometry/Vector.js";
import { ConnectiveLine } from "./geometry/Line.js";
import { ConnectedSurface } from "./geometry/Surface.js";
import {
  storeSurface,
  setSurfaceColor as manegerSetSurfaceColor,
  getAllSurfaceMeshes,
  getAllSurfaceUpdatables,
  storeLine,
  setLineColor as manegerSetLineColor,
  getAllLineMeshes,
  getAllLineUpdatables,
  getSurfaceArea as managerGetSurfaceArea,
} from "./geometry/GeometryManeger.js";

import { createControls } from "./systems/controls.js";
import { createRenderer } from "./systems/renderer.js";
import { Resizer } from "./systems/Resizer.js";
import { Loop } from "./systems/Loop.js";

class World {
  pointDefinitions = {};
  edgeDefinitions = [];
  surfaceDefinitions = [];
  vectorDefinitions = [];
  vectors = {};
  labels = [];

  constructor(container) {
    this.camera = createCamera();
    this.renderer = createRenderer();
    this.scene = createScene();
    this.loop = new Loop(this.camera, this.scene, this.renderer);
    container.append(this.renderer.domElement);

    this._setupSystems(container);
    this._setupGeometryData();
    this._createGeometry();
    this._addToScene();

    this.loop.updatables.push(this);
  }

  // PRIVATE SETUP METHODS

  _setupSystems(container) {
    this.controls = createControls(this.camera, this.renderer.domElement);
    const { ambientLight, mainLight } = createLights();
    this.scene.add(ambientLight, mainLight);
    new Resizer(container, this.camera, this.renderer);
  }

  _setupGeometryData() {
    // Define the points
    this.pointDefinitions = {
      Q1: [-2, 2, -2],
      Q2: [2, 2, -2],
      Q3: [2, -2, -2],
      Q4: [-2, -2, -2],

      Q5: [-2, 2, 2],
      Q6: [2, 2, 2],
      Q7: [2, -2, 2],
      Q8: [-2, -2, 2],
    };

    this.vectorDefinitions = [
      ["Q1", "Q2", "purple"], // Vector Q1 → Q2
      ["Q1", "Q3", "purple"], // Vector Q1 → Q3
    ];

    // Define the edges
    this.edgeDefinitions = [
      ["Q1", "Q2"],
      ["Q1", "Q3"],
      ["Q1", "Q5"],
      ["Q2", "Q3"],
      ["Q3", "Q4"],
      ["Q3", "Q7"],
      ["Q4", "Q1"],
      ["Q5", "Q6"],
      ["Q6", "Q7"],
      ["Q7", "Q8"],
      ["Q8", "Q5"],
      ["Q2", "Q6"],
      ["Q4", "Q8"],
    ];

    // Define the surfaces (faces)
    this.surfaceDefinitions = [
      ["Q1", "Q2", "Q3", "yellow"],
      ["Q3", "Q4", "Q1", "green"],

      ["Q5", "Q6", "Q7", "orange"],
      ["Q7", "Q8", "Q5", "orange"],

      ["Q4", "Q3", "Q7", "lightgreen"],
      ["Q7", "Q8", "Q4", "lightgreen"],

      ["Q1", "Q2", "Q6", "skyblue"],
      ["Q6", "Q5", "Q1", "skyblue"],

      ["Q1", "Q4", "Q8", "pink"],
      ["Q8", "Q5", "Q1", "pink"],

      ["Q2", "Q3", "Q7", "lavender"],
      ["Q7", "Q6", "Q2", "lavender"],
    ];
  }

  _createGeometry() {
    for (const [name, pos] of Object.entries(this.pointDefinitions)) {
      const point = createPoint(positionPoint);
      point.position.set(...pos);
      this.vectors[name] = point;
      const label = createPointLabel(name, pos[0], pos[1], pos[2]);
      this.labels.push(label);
    }

    for (const [startName, endName, color] of this.vectorDefinitions) {
      const startPos = this.vectors[startName].position;
      const endPos = this.vectors[endName].position;

      const vectorMesh = createVectorArrow(startPos, endPos, color);

      if (!this.vectorMeshes) this.vectorMeshes = [];
      this.vectorMeshes.push(vectorMesh);
    }

    for (const [name1, name2, color] of this.edgeDefinitions) {
      const line = new ConnectiveLine(
        this.vectors[name1],
        this.vectors[name2],
        color,
      );
      storeLine(line, name1, name2);
    }

    for (const [name1, name2, name3, color] of this.surfaceDefinitions) {
      const surface = new ConnectedSurface(
        this.vectors[name1],
        this.vectors[name2],
        this.vectors[name3],
        color,
      );
      storeSurface(surface, name1, name2, name3);
    }
  }

  _addToScene() {
    const coordinateLabels = createCoordinateLabels();

    this.scene.add(
      createAxesHelper(),
      createGridHelper(),
      coordinateLabels,
      ...Object.values(this.vectors),
      ...getAllLineMeshes(),
      ...getAllSurfaceMeshes(),
      ...(this.vectorMeshes || []),
      ...this.labels,
    );

    this.loop.updatables.push(
      this,
      ...getAllLineUpdatables(),
      ...getAllSurfaceUpdatables(),
    );
  }

  setLineColor(name1, name2, color) {
    manegerSetLineColor(name1, name2, color);
  }

  setSurfaceColor(name1, name2, name3, color) {
    manegerSetSurfaceColor(name1, name2, name3, color);
  }

  getSurfaceArea(name1, name2, name3) {
    // Delegates the request to the GeometryManager
    return managerGetSurfaceArea(name1, name2, name3);
  }

  tick(delta) {
    this.controls.update(delta);
  }

  focusOnXY() {
    this.controls.focusXY(36);
  }

  focusOnXZ() {
    this.controls.focusXZ(36);
  }

  focusOnYZ() {
    this.controls.focusYZ(36);
  }

  render() {
    this.renderer.render(this.scene, this.camera);
  }

  start() {
    this.loop.start();
  }

  stop() {
    this.loop.stop();
  }
}

export { World };
