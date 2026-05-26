import { World } from "./World/World.js";

function main() {
  const container = document.getElementById("scene-container");

  if (!container) {
    console.error(
      "HTML element '#scene-container' not found. Cannot start World.",
    );
    return;
  }

  const world = new World(container);

  const area1 = world.getSurfaceArea("Q1", "Q2", "Q3");
  const area2 = world.getSurfaceArea("Q3", "Q4", "Q1");

  const totalArea = area1 + area2;
  console.log(`Total Area of Q1Q2Q3Q4: ${totalArea.toFixed(2)} units²`);

  const xyButton = document.querySelector("#xy");
  const xzButton = document.querySelector("#xz");
  const yzButton = document.querySelector("#yz");

  if (xyButton) {
    xyButton.addEventListener("click", () => {
      world.focusOnXY();
    });
  }

  if (xzButton) {
    xzButton.addEventListener("click", () => {
      world.focusOnXZ();
    });
  }

  if (yzButton) {
    yzButton.addEventListener("click", () => {
      world.focusOnYZ();
    });
  }

  world.start();
}

main();
