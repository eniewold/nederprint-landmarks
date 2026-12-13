// Pand 12176988 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176988",
  origin: [121034.18,489005.05],
  groundHeight: 45.137,
  groundSamplePoints: [[-2.182,-0.497],[-2.417,1.339],[-1.947,-2.331],[-3.224,-0.63]],
  groundNapM: 2.147,
  parts: [
  {
    vertices: [
      [-1.303,3.265,-0.55],
      [-1.046,3.3,-0.55],
      [-1.055,3.371,-0.55],
      [0.758,3.529,-0.55],
      [1.001,-3.87,-0.55],
      [-0.373,-3.991,-0.55],
      [-0.373,-3.991,0.782],
      [1.001,-3.87,0.777],
      [0.758,3.529,4.05],
      [-1.055,3.371,4.067],
      [-1.303,3.265,4.028],
      [-1.046,3.3,4.032],
    ],
    faces: [
      [1,2,3],
      [1,4,5],
      [5,0,1],
      [4,1,3],
      [7,5,4],
      [5,7,6],
      [3,8,7],
      [7,4,3],
      [2,9,8],
      [8,3,2],
      [6,0,5],
      [0,6,10],
      [11,2,1],
      [2,11,9],
      [0,10,1],
      [11,1,10],
      [8,9,11],
      [6,7,11],
      [11,10,6],
      [8,11,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.759,3.526],[-1.313,3.345]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.26,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176988-amsterdam",
  name: "Pand 12176988 (Amsterdam)",
  description: "Pand 12176988 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
