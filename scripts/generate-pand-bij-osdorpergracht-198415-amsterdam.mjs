// Pand bij Osdorpergracht (198415) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198415",
  origin: [115549.99,486126.49],
  groundHeight: 42.207,
  groundSamplePoints: [[0.042,-2.896],[-0.685,-2.907],[0.769,-2.884],[0.058,-3.946]],
  groundNapM: -0.783,
  parts: [
  {
    vertices: [
      [-1.48,1.527,-0.55],
      [1.428,1.574,-0.55],
      [1.475,-1.516,-0.55],
      [-1.434,-1.562,-0.55],
      [-1.48,1.527,2.632],
      [1.428,1.574,2.64],
      [1.475,-1.516,2.617],
      [-1.434,-1.562,2.609],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,4,1],
      [5,1,4],
      [1,5,6],
      [6,2,1],
      [7,0,3],
      [0,7,4],
      [7,3,2],
      [2,6,7],
      [5,4,6],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.434,-1.569],[1.475,-1.523]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.93,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-osdorpergracht-198415-amsterdam",
  name: "Pand bij Osdorpergracht (198415)",
  description: "De gevel aan de waterzijde is circa 2,91 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00750/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
