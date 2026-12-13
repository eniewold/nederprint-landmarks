// Pand 12174630 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174630",
  origin: [120438.52,487725.97],
  groundHeight: 43.728,
  groundSamplePoints: [[-1.329,3.83],[-0.428,4.14],[-2.23,3.52],[-1.671,4.822]],
  groundNapM: 0.738,
  parts: [
  {
    vertices: [
      [2.695,-1.945,-0.55],
      [-0.902,-3.199,-0.55],
      [-2.687,1.922,-0.55],
      [0.915,3.163,-0.55],
      [1.669,0.999,-0.55],
      [2.319,-0.865,-0.55],
      [-1.275,-2.132,-0.55],
      [-1.937,-0.232,-0.55],
      [-1.937,-0.232,8.004],
      [-1.275,-2.132,5.771],
      [-2.687,1.922,5.308],
      [0.915,3.163,5.311],
      [1.669,0.999,8.018],
      [-0.902,-3.199,5.666],
      [2.695,-1.945,5.72],
      [2.319,-0.865,5.827],
    ],
    faces: [
      [6,5,0],
      [0,1,6],
      [3,7,2],
      [7,3,4],
      [5,6,4],
      [7,4,6],
      [9,7,6],
      [7,9,8],
      [10,2,7],
      [7,8,10],
      [2,10,3],
      [11,3,10],
      [3,11,4],
      [12,4,11],
      [13,1,0],
      [0,14,13],
      [4,12,15],
      [15,5,4],
      [13,6,1],
      [6,13,9],
      [5,15,14],
      [14,0,5],
      [10,8,11],
      [12,11,8],
      [9,12,8],
      [12,9,15],
      [9,13,14],
      [14,15,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.912,3.173],[-2.691,1.933]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.02,0.72],[4.1,5.24,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174630-amsterdam",
  name: "Pand 12174630 (Amsterdam)",
  description: "Pand 12174630 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
