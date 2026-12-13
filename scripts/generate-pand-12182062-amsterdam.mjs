// Pand 12182062 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182062",
  origin: [122137.29,487089.94],
  groundHeight: 45.077,
  groundSamplePoints: [[-1.324,1.941],[-1.882,1.562],[-0.766,2.321],[-1.915,2.809]],
  groundNapM: 2.087,
  parts: [
  {
    vertices: [
      [1.677,-0.084,-0.55],
      [-0.555,-1.601,-0.55],
      [-1.68,0.052,-0.55],
      [0.552,1.571,-0.55],
      [-0.555,-1.601,2.427],
      [1.677,-0.084,2.915],
      [0.552,1.571,3.517],
      [-1.68,0.052,3.029],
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
    line: [[0.551,1.584],[-1.681,0.066]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.41,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12182062-amsterdam",
  name: "Pand 12182062 (Amsterdam)",
  description: "Pand 12182062 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
