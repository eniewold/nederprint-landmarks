// Pand bij Osdorpergracht (198417) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012198417",
  origin: [115558.74,486126.63],
  groundHeight: 42.192,
  groundSamplePoints: [[0.046,-2.895],[-0.683,-2.907],[0.776,-2.884],[0.063,-3.945]],
  groundNapM: -0.798,
  parts: [
  {
    vertices: [
      [-1.481,1.527,-0.55],
      [1.437,1.574,-0.55],
      [1.483,-1.516,-0.55],
      [-1.436,-1.562,-0.55],
      [1.437,1.574,2.666],
      [-1.481,1.527,2.635],
      [1.483,-1.516,2.628],
      [-1.436,-1.562,2.597],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.435,-1.569],[1.484,-1.522]],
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
  slug: "pand-bij-osdorpergracht-198417-amsterdam",
  name: "Pand bij Osdorpergracht (198417)",
  description: "De gevel aan de waterzijde is circa 2,92 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_24_09_11_56_00752/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
