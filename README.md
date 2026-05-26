[🇺🇦](./README.uk.md)

# Three.js & WebGL Fundamentals

### [Live Demo](https://semivate.github.io/threejs-graphics-fundamentals/)

![Gameplay](./public/video.gif)

An interactive 3D sandbox or vector visualizer for research in low-level computer graphics, vector algebra, and topology. This prototype serves as a lightweight environment for visualizing analytical geometry, validating vector operations, and dynamically computing topological surfaces in real-time.

## Technical Solutions

- **Math Core**: Implementation of an algorithm for calculating the area of 3D polygons using the cross product, and handling of vector normalization.

  To calculate polygon surface area dynamically without executing heavy mesh algorithms, the renderer processes analytical vector algebra on every tick:

$$\vec{AB} = B - A, \quad \vec{AC} = C - A$$

$$\text{Area} = 0.5 \times \| \vec{AB} \times \vec{AC} \|$$

```javascript
// ConnectedSurface.js
calculateArea() {
  const vectorAB = B.clone().sub(A);
  const vectorAC = C.clone().sub(A);
  const crossProduct = vectorAB.cross(vectorAC);
  this.area = 0.5 * crossProduct.length();
  return this.area;
}
```

## Performance Optimization & System Architecture

- **Direct Memory Allocation**: Instead of relying on slow high-level primitives, the engine handles raw vertex data using typed arrays (`Float32Array`, `Uint16Array`) wrapped directly into `BufferAttribute` objects. This bypasses CPU garbage collection bottlenecks and pre-allocates contiguous memory blocks on the GPU.
- **Dynamic Buffer Invalidation**: To update geometry during transformations, the system completely avoids costly mesh re-instantiation. Instead, it mutates the existing underlying vertex array positions in-place.
- **Viewport & High-DPI Adaptation**: Managed by `Resizer.js`, the engine automatically triggers projection matrix recalibration viewport changes and caps the device pixel ratio.
- **Data Registry (Geometry Cache)**: Implements a custom structural data manager (`GeometryManager.js`) featuring automated sorting and indexing for edges and surfaces, this ensures strict data integrity, eliminates visual object duplication.
- **Interactive Camera Pipeline**: Integrates native `OrbitControls` with viewport adjustments, enabling instant, seamless transitions between perspective view and orthographic projections (XY front view, XZ top view, YZ side view).

## Technologies Used

- JavaScript (ES6+)
- Three.js / WebGL
- Vite
- HTML5
- Node.js & npm

## Preview

![Gameplay](./public/img.png)
