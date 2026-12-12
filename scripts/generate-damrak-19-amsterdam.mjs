// Damrak 19, Amsterdam. +X volgt de voorgevel naar het noordoosten.
import { rokinHouse } from "./rokin-a-gevels.mjs";

import { Manifold, prism } from "./efteling-kit.mjs";

// De BAG-contour van nr. 19 overlapt die van nr. 18 met 1,95 m² en
// die van nr. 20–21 met 15,75 m². Snijd de volledige hoogte terug tot
// de ingemeten buurgevels in lokale meters. De korte knik vooraan links
// laat ook het achtkant van nr. 20–21 vrij.
function decorate({ vertices, triangles }) {
  const shell = Manifold.ofMesh({
    numProp: 3,
    vertProperties: Float32Array.from(vertices.flat()),
    triVerts: Uint32Array.from(triangles.flat()),
  });
  const lot = prism([
    [0.36, -0.18], [5.86, -0.18], [5.86, 0],
    [0.882, 15.51], [-5.071, 34.116], [-5.71, 36],
    [-10.121, 36], [-9.272, 32.964], [-7.055, 25.143],
    [-0.111, 1.514], [0.111, 1.411], [0.36, 0.81],
  ], -1, 25);
  const mesh = shell.intersect(lot).getMesh();
  return { vertices: [...mesh.vertProperties], triangles: [...mesh.triVerts] };
}

const { band, window, bell, write } = rokinHouse(5.5000, decorate(buildingGeometry()));

// Winkelhuis met drie brede glaspuien boven elkaar, daarboven twee teruglopende boogvensters en een gebogen geveltop met bekroning.
window(1.71, 1.93, 0.19, 3.49, 0, 0.62);
window(4.36, 2.16, 0.47, 3.49, 0, 0.62);
band(0.44, 5.59, 4.09, 0.44, 0.39);
for (const low of [4.26, 7.57, 10.91]) {
  window(3.05, 4.65, low, low + 2.65, low > 10 ? 0.33 : 0);
  band(0.44, 5.59, low, 0.33, 0.27);
}
bell(2.98, 4.77, 13.83, 4.09, 16.95, 19.46);
window(2.97, 3.38, 14.05, 16.15, 0.34);
window(2.97, 2.69, 16.61, 18.41, 1.09);
band(1.12, 4.78, 16.55, 0.41, 0.19);
band(2.48, 3.43, 19.43, 0.31, 0.25);

await write({
  slug: "damrak-19-amsterdam",
  name: "Damrak 19",
  origin: [121636.798, 487739.439],
  xAxis: [0.636807275, 0.771023018],
  groundHeight: 44.189,
  groundSamplePoints: [[1.066, -1.35], [2.962, -1.35], [4.857, -1.35]],
  groundNapM: 1.199,
  id: "0363100012253755",
  description: "Winkelhuis met drie brede glaspuien boven elkaar, daarboven twee teruglopende boogvensters en een gebogen geveltop met bekroning. De oorsprong ligt links aan de voorgevel van het pand, de lokale X-as wijst naar het noordoosten. Fijne ornamenten zijn vereenvoudigd.",
  sources: [
    "https://www.straatfoto-amsterdam.nl/d/damrak.htm",
    "https://mforamsterdam.com/nl/damrak/",
  ],
});

// © 3DBAG by tudelft3d and 3DGI, LoD 2.2, CC BY 4.0.
// https://docs.3dbag.nl/en/copyright/ — https://creativecommons.org/licenses/by/4.0/
// Getrianguleerde dak- en wandvlakken in lokale meters met afgevlakte voet.
function buildingGeometry() {
  return {
    vertices: [
      [-5.8899, 19.4509, -0.5], [-9.0321, 29.8241, -0.5], [-2.0045, 24.7403, -0.5],
      [1.2534, 0.0013, -0.5], [-1.4179, 4.6897, -0.5], [5.9258, 0.0005, -0.5],
      [0.0025, 0.0005, -0.5], [-4.2495, 14.0368, -0.5], [-9.2408, 32.985, -0.5],
      [-5.0167, 34.1379, -0.5], [-4.0303, 31.0591, -0.5], [-9.9283, 32.7842, -0.5],
      [-1.8411, 6.0847, -0.5], [5.9258, 0.0005, 18.259], [1.2534, 0.0013, 16.224],
      [1.2534, 0.0013, 18.244], [0.0025, 0.0005, 16.118], [-4.2495, 14.0368, 17.737],
      [-5.8899, 19.4509, 5.567], [-5.8899, 19.4509, 17.764], [-1.8411, 6.0847, 18.234],
      [-4.2495, 14.0368, 18.227], [-9.9283, 32.7842, 6.488], [-9.2408, 32.985, 6.495],
      [-9.0321, 29.8241, 5.519], [-9.0321, 29.8241, 6.179], [-5.0167, 34.1379, 6.529],
      [-4.3465, 19.6582, 17.805], [-4.3465, 19.6582, 18.227], [-5.3566, 23.2038, 18.224],
      [-5.3566, 23.2038, 5.562], [-4.3465, 19.6582, 5.579], [-3.026, 15.024, 17.779],
      [-3.026, 15.024, 18.231], [-0.1598, 4.9662, 18.24], [-0.5404, 6.3016, 18.238],
      [-0.1598, 4.9662, 16.085], [-4.0303, 31.0591, 5.553], [-4.0303, 31.0591, 6.207],
      [-2.0045, 24.7403, 5.584], [-2.0045, 24.7403, 18.235], [-1.4179, 4.6897, 15.979],
    ],
    triangles: [
      [0, 1, 2], [3, 4, 5], [3, 6, 4], [2, 5, 7], [8, 9, 10],
      [11, 8, 1], [12, 5, 4], [10, 2, 1], [8, 10, 1], [7, 5, 12],
      [0, 2, 7], [5, 13, 14], [14, 3, 5], [15, 14, 13], [3, 14, 16],
      [16, 6, 3], [7, 17, 18], [18, 0, 7], [19, 18, 17], [12, 20, 17],
      [17, 7, 12], [21, 17, 20], [11, 22, 8], [23, 8, 22], [24, 25, 22],
      [11, 1, 24], [24, 22, 11], [8, 23, 9], [26, 9, 23], [27, 28, 29],
      [30, 31, 27], [27, 29, 30], [18, 19, 31], [27, 31, 19], [32, 33, 27],
      [28, 27, 33], [34, 35, 36], [9, 26, 37], [37, 10, 9], [38, 37, 26],
      [39, 40, 13], [5, 2, 39], [39, 13, 5], [37, 38, 25], [25, 24, 37],
      [6, 16, 41], [41, 4, 6], [17, 21, 32], [33, 32, 21], [4, 41, 12],
      [20, 12, 41], [14, 15, 34], [34, 36, 14], [0, 18, 24], [24, 1, 0],
      [10, 37, 2], [39, 2, 37], [30, 29, 39], [40, 39, 29], [23, 22, 25],
      [38, 26, 23], [23, 25, 38], [27, 19, 32], [17, 32, 19], [36, 35, 41],
      [20, 41, 35], [41, 16, 36], [14, 36, 16], [18, 31, 30], [39, 37, 30],
      [24, 18, 30], [24, 30, 37], [15, 13, 34], [21, 20, 35], [29, 28, 40],
      [34, 13, 35], [33, 21, 35], [33, 40, 28], [35, 13, 33], [40, 33, 13],
    ],
  };
}
