// Pand 12174310 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174310",
  origin: [120338.33,487219.01],
  groundHeight: 43.841,
  groundSamplePoints: [[3.782,1.469],[3.989,0.885],[3.576,2.053],[4.772,1.819]],
  groundNapM: 0.851,
  parts: [
  {
    vertices: [
      [-2.912,0.144,-0.55],
      [2.099,2.174,-0.55],
      [2.924,-0.162,-0.55],
      [-2.078,-2.215,-0.55],
      [2.099,2.174,3.059],
      [-2.912,0.144,3.008],
      [2.924,-0.162,2.967],
      [-2.078,-2.215,2.914],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.922,-0.148],[2.097,2.187]],
    margin: 0.4,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.31,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-2.079,-2.202],[2.922,-0.148]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.26,0.585]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174310-amsterdam",
  name: "Pand 12174310 (Amsterdam)",
  description: "Pand 12174310 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
