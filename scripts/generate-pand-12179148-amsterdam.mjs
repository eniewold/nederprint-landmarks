// Pand 12179148 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179148",
  origin: [121422.99,488390.9],
  groundHeight: 44.836,
  groundSamplePoints: [[2.503,1.051],[3.443,-1.172],[1.563,3.273],[3.47,1.46]],
  groundNapM: 1.846,
  parts: [
  {
    vertices: [
      [0.631,-4.986,-0.55],
      [-3.13,3.903,-0.55],
      [-0.619,4.963,-0.55],
      [3.141,-3.926,-0.55],
      [0.631,-4.986,2.33],
      [3.141,-3.926,2.413],
      [-0.619,4.963,2.42],
      [-3.13,3.903,2.338],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [4,0,3],
      [3,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,2],
      [6,2,7],
      [4,1,0],
      [1,4,7],
      [5,6,4],
      [7,4,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.14,-3.92],[-0.62,4.97]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,1.73,0.571]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179148-amsterdam",
  name: "Pand 12179148 (Amsterdam)",
  description: "Pand 12179148 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 4 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
