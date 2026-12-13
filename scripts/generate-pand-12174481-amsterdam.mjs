// Pand 12174481 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174481",
  origin: [120736.16,486416.78],
  groundHeight: 43.881,
  groundSamplePoints: [[1.875,1.586],[1.214,2.341],[2.535,0.832],[2.665,2.278]],
  groundNapM: 0.891,
  parts: [
  {
    vertices: [
      [2.18,-0.828,-0.55],
      [0.54,-2.204,-0.55],
      [-2.191,0.696,-0.55],
      [-0.461,2.191,-0.55],
      [0.54,-2.204,6.127],
      [2.18,-0.828,7.488],
      [-0.461,2.191,8.0],
      [-2.191,0.696,6.542],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [4,1,0],
      [0,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,3],
      [6,3,7],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.18,-0.812],[-0.462,2.206]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.99,0.72],[5.07,6.77,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174481-amsterdam",
  name: "Pand 12174481 (Amsterdam)",
  description: "Pand 12174481 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
