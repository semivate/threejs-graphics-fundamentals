const surfaceMap = {};

function getSurfaceKey(name1, name2, name3) {
  return [name1, name2, name3].sort().join("_");
}

function storeSurface(surfaceInstance, name1, name2, name3) {
  const key = getSurfaceKey(name1, name2, name3);
  surfaceMap[key] = surfaceInstance;
}

function setSurfaceColor(name1, name2, name3, color) {
  const key = getSurfaceKey(name1, name2, name3);
  const surface = surfaceMap[key];

  if (surface) {
    surface.setColor(color);
  } else {
    console.warn(
      `Surface with points ${name1}, ${name2}, ${name3} not found for color change.`,
    );
  }
}

function getSurfaceArea(name1, name2, name3) {
  const key = getSurfaceKey(name1, name2, name3);
  const surface = surfaceMap[key];

  if (surface && typeof surface.area === "number") {
    return surface.area;
  } else {
    console.warn(
      `Surface with points ${name1}, ${name2}, ${name3} not found or area not calculated.`,
    );
    return null;
  }
}

function getAllSurfaceMeshes() {
  return Object.values(surfaceMap).map((surface) => surface.mesh);
}

function getAllSurfaceUpdatables() {
  return Object.values(surfaceMap);
}

const lineMap = {};

function getLineKey(name1, name2) {
  return [name1, name2].sort().join("_");
}

function storeLine(lineInstance, name1, name2) {
  const key = getLineKey(name1, name2);
  lineMap[key] = lineInstance;
}

function setLineColor(name1, name2, color) {
  const key = getLineKey(name1, name2);
  const line = lineMap[key];

  if (line) {
    line.setColor(color);
  } else {
    console.warn(
      `Line with points ${name1}, ${name2} not found for color change.`,
    );
  }
}

function getAllLineMeshes() {
  return Object.values(lineMap).map((line) => line.mesh);
}

function getAllLineUpdatables() {
  return Object.values(lineMap);
}

export {
  // Surface exports
  storeSurface,
  setSurfaceColor,
  getSurfaceArea,
  getAllSurfaceMeshes,
  getAllSurfaceUpdatables,

  // Line exports
  storeLine,
  setLineColor,
  getAllLineMeshes,
  getAllLineUpdatables,
};
