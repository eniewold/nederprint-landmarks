// Pand bij Osdorpergracht (198421) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198421",
  origin: [115576.27,486126.91],
  groundHeight: 42.233,
  groundSamplePoints: [[0.044,-2.895],[0.779,-2.884],[-0.691,-2.907],[0.061,-3.945]],
  groundNapM: -0.757,
  parts: [
  {
    vertices: [
      [-1.494,1.527,-0.55],
      [1.445,1.574,-0.55],
      [1.492,-1.516,-0.55],
      [-1.448,-1.562,-0.55],
      [1.445,1.574,2.623],
      [-1.494,1.527,2.627],
      [1.492,-1.516,2.576],
      [-1.448,-1.562,2.581],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.447,-1.569],[1.492,-1.522]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.91,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-osdorpergracht-198421-amsterdam",
  name: "Pand bij Osdorpergracht (198421)",
  description: "De gevel aan de waterzijde is circa 2,94 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00755/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
