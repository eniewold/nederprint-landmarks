// Pand 100091822 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100091822",
  origin: [122416.36,486236.1],
  groundHeight: 43.184,
  groundSamplePoints: [[2.469,0.741],[2.123,1.886],[2.815,-0.405],[3.474,1.044]],
  groundNapM: 0.194,
  parts: [
  {
    vertices: [
      [-0.492,-2.648,-0.55],
      [-1.875,1.933,-0.55],
      [0.482,2.644,-0.55],
      [1.864,-1.938,-0.55],
      [-0.492,-2.648,3.401],
      [1.864,-1.938,3.101],
      [0.482,2.644,3.097],
      [-1.875,1.933,3.396],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,3],
      [5,3,6],
      [1,7,6],
      [6,2,1],
      [7,1,0],
      [0,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.868,-1.94],[0.485,2.641]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.48,0.519]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100091822-amsterdam",
  name: "Pand 100091822 (Amsterdam)",
  description: "Pand 100091822 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
