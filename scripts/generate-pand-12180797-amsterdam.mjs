// Pand 12180797 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180797",
  origin: [123972.72,486868.09],
  groundHeight: 43.988,
  groundSamplePoints: [[-1.633,4.152],[-1.115,4.163],[-2.15,4.14],[-1.656,5.201]],
  groundNapM: 0.998,
  parts: [
  {
    vertices: [
      [0.57,-2.809,-0.55],
      [-2.637,2.788,-0.55],
      [-0.568,2.834,-0.55],
      [2.65,-2.786,-0.55],
      [-0.425,2.585,-0.55],
      [-1.54,0.875,-0.55],
      [1.478,-0.74,-0.55],
      [-0.224,-1.423,-0.55],
      [0.57,-2.809,9.697],
      [2.65,-2.786,9.563],
      [-0.224,-1.423,9.289],
      [-0.224,-1.423,8.916],
      [1.478,-0.74,8.962],
      [1.478,-0.74,8.919],
      [-0.568,2.834,13.618],
      [-2.637,2.788,13.971],
      [-1.54,0.875,8.897],
      [-1.54,0.875,13.192],
      [-0.425,2.585,8.891],
      [-0.425,2.585,13.517],
    ],
    faces: [
      [7,6,0],
      [6,3,0],
      [4,5,2],
      [5,1,2],
      [5,6,7],
      [6,5,4],
      [9,0,3],
      [0,9,8],
      [11,7,0],
      [11,8,10],
      [8,11,0],
      [11,10,12],
      [12,13,11],
      [1,15,14],
      [14,2,1],
      [16,5,7],
      [7,11,16],
      [16,1,5],
      [16,17,15],
      [1,16,15],
      [18,19,17],
      [17,16,18],
      [4,18,6],
      [13,6,18],
      [13,12,9],
      [3,6,13],
      [13,9,3],
      [2,14,18],
      [18,4,2],
      [19,18,14],
      [16,11,13],
      [13,18,16],
      [10,8,12],
      [9,12,8],
      [15,17,14],
      [19,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.568,2.825],[-2.637,2.779]],
    margin: 0.38,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.72,0.72],[4.8,6.92,0.58],[7.82,9.95,0.58],[10.85,12.97,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12180797-amsterdam",
  name: "Pand 12180797 (Amsterdam)",
  description: "Pand 12180797 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
