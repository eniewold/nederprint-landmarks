// Pand bij Osdorpergracht (198424) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198424",
  origin: [115567.51,486126.77],
  groundHeight: 42.195,
  groundSamplePoints: [[0.04,-2.895],[0.772,-2.884],[-0.692,-2.907],[0.057,-3.945]],
  groundNapM: -0.795,
  parts: [
  {
    vertices: [
      [-1.493,1.527,-0.55],
      [1.437,1.574,-0.55],
      [1.482,-1.516,-0.55],
      [-1.446,-1.562,-0.55],
      [1.482,-1.516,2.648],
      [1.437,1.574,2.653],
      [-1.493,1.527,2.64],
      [-1.446,-1.562,2.636],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,6,1],
      [5,1,6],
      [1,5,4],
      [4,2,1],
      [7,0,3],
      [0,7,6],
      [7,3,2],
      [2,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.446,-1.569],[1.483,-1.522]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.96,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-osdorpergracht-198424-amsterdam",
  name: "Pand bij Osdorpergracht (198424)",
  description: "De gevel aan de waterzijde is circa 2,93 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00753/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
