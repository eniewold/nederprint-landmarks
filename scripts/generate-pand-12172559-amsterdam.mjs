// Pand 12172559 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172559",
  origin: [120699.81,488291.16],
  groundHeight: 43.495,
  groundSamplePoints: [[0.696,-2.737],[1.181,-2.614],[0.211,-2.86],[0.954,-3.755]],
  groundNapM: 0.505,
  parts: [
  {
    vertices: [
      [1.334,-1.171,-0.55],
      [-0.604,-1.662,-0.55],
      [-1.33,1.196,-0.55],
      [0.61,1.687,-0.55],
      [-0.604,-1.662,2.435],
      [1.334,-1.171,2.459],
      [0.61,1.687,2.548],
      [-1.33,1.196,2.525],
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
    line: [[-0.605,-1.674],[1.334,-1.183]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.78,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172559-amsterdam",
  name: "Pand 12172559 (Amsterdam)",
  description: "Pand 12172559 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
