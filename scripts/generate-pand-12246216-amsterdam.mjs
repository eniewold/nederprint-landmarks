// Pand 12246216 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246216",
  origin: [122278.06,487003.25],
  groundHeight: 45.026,
  groundSamplePoints: [[2.361,1.555],[2.653,1.113],[2.07,1.998],[3.239,2.133]],
  groundNapM: 2.036,
  parts: [
  {
    vertices: [
      [1.816,-0.086,-0.55],
      [-0.648,-1.708,-0.55],
      [-1.814,0.064,-0.55],
      [0.652,1.686,-0.55],
      [1.816,-0.086,2.767],
      [0.652,1.686,2.773],
      [-1.814,0.064,2.745],
      [-0.648,-1.708,2.738],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [3,5,4],
      [4,0,3],
      [2,6,3],
      [5,3,6],
      [7,2,1],
      [2,7,6],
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
    line: [[1.816,-0.072],[0.651,1.699]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.09,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12246216-amsterdam",
  name: "Pand 12246216 (Amsterdam)",
  description: "Pand 12246216 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
