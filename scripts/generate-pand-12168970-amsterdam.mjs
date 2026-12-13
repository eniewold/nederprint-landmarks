// Pand 12168970 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168970",
  origin: [120348.68,487226.89],
  groundHeight: 43.964,
  groundSamplePoints: [[-1.009,2.75],[0.186,3.174],[-2.203,2.326],[-1.36,3.74]],
  groundNapM: 0.974,
  parts: [
  {
    vertices: [
      [-1.779,-2.327,-0.55],
      [-2.945,0.617,-0.55],
      [1.833,2.312,-0.55],
      [2.904,-0.702,-0.55],
      [-1.779,-2.327,3.136],
      [2.904,-0.702,3.128],
      [1.833,2.312,2.651],
      [-2.945,0.617,2.664],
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
    line: [[1.832,2.326],[-2.946,0.63]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.05,0.551]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.781,-2.314],[2.903,-0.689]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.41,0.539]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[2.903,-0.689],[1.832,2.326]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.946,0.63],[-1.781,-2.314]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.1,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12168970-amsterdam",
  name: "Pand 12168970 (Amsterdam)",
  description: "Pand 12168970 in Amsterdam. 4 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
