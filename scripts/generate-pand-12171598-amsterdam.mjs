// Pand 12171598 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171598",
  origin: [120916.04,486650.92],
  groundHeight: 43.846,
  groundSamplePoints: [[-2.183,-2.343],[-3.236,-1.365],[-1.131,-3.322],[-2.898,-3.113]],
  groundNapM: 0.856,
  parts: [
  {
    vertices: [
      [3.334,-0.669,-0.55],
      [0.84,-3.327,-0.55],
      [-3.371,0.586,-0.55],
      [-2.994,0.995,-0.55],
      [-0.76,3.299,-0.55],
      [0.84,-3.327,3.694],
      [3.334,-0.669,3.69],
      [-2.994,0.995,3.615],
      [-3.371,0.586,3.615],
      [-0.76,3.299,3.612],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [3,0,1],
      [0,6,1],
      [5,1,6],
      [7,3,2],
      [2,8,7],
      [8,2,1],
      [1,5,8],
      [9,4,3],
      [3,7,9],
      [4,9,0],
      [6,0,9],
      [8,5,7],
      [9,7,6],
      [5,6,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.37,0.602],[0.841,-3.311]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.95,0.614]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12171598-amsterdam",
  name: "Pand 12171598 (Amsterdam)",
  description: "Pand 12171598 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
