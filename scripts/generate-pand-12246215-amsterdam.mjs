// Pand 12246215 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246215",
  origin: [122276.9,487005.02],
  groundHeight: 45.035,
  groundSamplePoints: [[2.356,1.557],[2.064,2.0],[2.647,1.114],[3.233,2.134]],
  groundNapM: 2.045,
  parts: [
  {
    vertices: [
      [1.812,-0.084,-0.55],
      [-0.654,-1.706,-0.55],
      [-1.819,0.064,-0.55],
      [0.646,1.686,-0.55],
      [1.812,-0.084,2.765],
      [0.646,1.686,2.755],
      [-1.819,0.064,2.713],
      [-0.654,-1.706,2.723],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [3,5,0],
      [4,0,5],
      [2,6,3],
      [5,3,6],
      [6,2,1],
      [1,7,6],
      [7,1,0],
      [0,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.811,-0.071],[0.645,1.7]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.07,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12246215-amsterdam",
  name: "Pand 12246215 (Amsterdam)",
  description: "Pand 12246215 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
