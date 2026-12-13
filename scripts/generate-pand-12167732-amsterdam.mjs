// Pand 12167732 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167732",
  origin: [120981.94,487952.07],
  groundHeight: 43.913,
  groundSamplePoints: [[2.794,-1.572],[2.121,-2.774],[3.467,-0.368],[3.71,-2.084]],
  groundNapM: 0.923,
  parts: [
  {
    vertices: [
      [0.268,-3.306,-0.55],
      [-2.974,-1.482,-0.55],
      [-0.27,3.325,-0.55],
      [2.962,1.506,-0.55],
      [-2.974,-1.482,5.318],
      [0.268,-3.306,5.263],
      [2.962,1.506,5.175],
      [-0.27,3.325,5.23],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.269,-3.318],[2.963,1.494]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.52,0.594]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12167732-amsterdam",
  name: "Pand 12167732 (Amsterdam)",
  description: "Pand 12167732 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
