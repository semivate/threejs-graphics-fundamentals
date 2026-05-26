import {
  ArrowHelper,
  BufferGeometry,
  Float32BufferAttribute,
  Group,
  LineBasicMaterial,
  LineSegments,
  Vector3,
  Sprite,
  CanvasTexture,
  SpriteMaterial,
  LinearFilter,
} from "three";

//Create Grid
function createGridHelper(size = 20, divisions = 20, color = 0xcccccc) {
  const halfSize = size / 2;
  const step = size / divisions;
  const points = [];

  //XZ
  for (let i = 0; i <= divisions; i++) {
    const coord = i * step - halfSize;

    points.push(coord, 0, -halfSize);
    points.push(coord, 0, halfSize);

    points.push(-halfSize, 0, coord);
    points.push(halfSize, 0, coord);
  }

  //XY
  for (let i = 0; i <= divisions; i++) {
    const coord = i * step - halfSize;

    points.push(coord, -halfSize, 0);
    points.push(coord, halfSize, 0);

    points.push(-halfSize, coord, 0);
    points.push(halfSize, coord, 0);
  }

  //YZ
  for (let i = 0; i <= divisions; i++) {
    const coord = i * step - halfSize;

    points.push(0, coord, -halfSize);
    points.push(0, coord, halfSize);

    points.push(0, -halfSize, coord);
    points.push(0, halfSize, coord);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(points, 3));

  const material = new LineBasicMaterial({
    color: color,
    transparent: true,
    opacity: 0.25,
  });

  const grid = new LineSegments(geometry, material);

  return grid;
}

//Create Helpers
function createAxesHelper(lenght = 10) {
  const origin = new Vector3(0, 0, 0);
  const arrowHeadLength = 0.08 * lenght;
  const arrowHeadWidth = 0.02 * lenght;

  const axesGroup = new Group();

  const axesConfig = [
    // Positive Directions
    { dir: new Vector3(1, 0, 0), color: 0xff0000, name: "+X" },
    { dir: new Vector3(0, 1, 0), color: 0x00ff00, name: "+Y" },
    { dir: new Vector3(0, 0, 1), color: 0x0000ff, name: "+Z" },

    // Negative Directions
    { dir: new Vector3(-1, 0, 0), color: 0xff7777, name: "-X" },
    { dir: new Vector3(0, -1, 0), color: 0x77ff77, name: "-Y" },
    { dir: new Vector3(0, 0, -1), color: 0x7777ff, name: "-Z" },
  ];

  axesConfig.forEach((config) => {
    const arrow = new ArrowHelper(
      config.dir, // direction vector
      origin, // origin vector (always 0,0,0)
      lenght, // length
      config.color, // hex color
      arrowHeadLength, // head length
      arrowHeadWidth, // head width
    );
    axesGroup.add(arrow);
  });

  return axesGroup;
}

// Text
function makeTextSprite(message, x, y, z, size = 1.5, color = "black") {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");

  canvas.width = 512;
  canvas.height = 128;

  context.font = "Bold 100px 'Courier New'";
  context.fillStyle = color;
  context.textAlign = "center";
  context.fillText(message, canvas.width / 2, 85);

  const texture = new CanvasTexture(canvas);
  texture.minFilter = LinearFilter;

  const spriteMaterial = new SpriteMaterial({
    map: texture,
    transparent: true,
  });

  const sprite = new Sprite(spriteMaterial);
  sprite.scale.set(size, (size * canvas.height) / canvas.width, 1);
  sprite.position.set(x, y, z);

  return sprite;
}

// Number labels
function createCoordinateLabels(size = 9, divisions = 9) {
  const halfSize = size / 2;
  const step = size / divisions;
  const labelsGroup = new Group();

  for (let i = 1; i <= divisions; i++) {
    const coord = i * step;

    // Positive X Label
    labelsGroup.add(makeTextSprite(String(coord), coord + 0.2, -0.2, 0.2, 1));

    // Negative X Label
    labelsGroup.add(makeTextSprite(String(-coord), -coord - 0.2, -0.2, 0.2, 1));

    // Positive Z Label
    labelsGroup.add(makeTextSprite(String(coord), -0.2, -0.2, coord + 0.2, 1));

    // Negative Z Label
    labelsGroup.add(
      makeTextSprite(String(-coord), -0.2, -0.2, -coord - 0.2, 1),
    );

    // Positive Y Label
    labelsGroup.add(makeTextSprite(String(coord), -0.2, coord + 0.2, 0.2, 1));

    // Negative Y Label
    labelsGroup.add(makeTextSprite(String(-coord), -0.2, -coord - 0.2, 0.2, 1));
  }

  return labelsGroup;
}

function createPointLabel(text, x, y, z, offset = 0.2) {
  const labelGroup = new Group();

  const baseOffset = offset;
  const zOffset = 0.01;

  let offsetX = Math.sign(x) * baseOffset;
  let offsetY = y !== 0 ? Math.sign(y) * baseOffset : 0;

  const labelSprite = makeTextSprite(text, 0, 0, 0, 1);

  labelGroup.add(labelSprite);
  labelGroup.position.set(x + offsetX, y + offsetY, z + zOffset);

  return labelGroup;
}

export {
  createAxesHelper,
  createGridHelper,
  createCoordinateLabels,
  createPointLabel,
};
