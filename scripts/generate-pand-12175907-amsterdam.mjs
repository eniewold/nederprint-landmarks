// Pand 12175907 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175907",
  origin: [121143.01,486121.14],
  groundHeight: 44.135,
  groundSamplePoints: [[0.758,3.296],[1.773,3.064],[-0.256,3.528],[0.992,4.32]],
  groundNapM: 1.145,
  parts: [
  {
    vertices: [
      [1.577,-2.44,-0.55],
      [-2.478,-1.508,-0.55],
      [-1.572,2.457,-0.55],
      [2.488,1.53,-0.55],
      [1.616,-2.269,-0.55],
      [-1.981,0.666,-0.55],
      [2.174,1.601,-0.55],
      [1.616,-2.269,7.044],
      [2.488,1.53,6.887],
      [-1.572,2.457,7.334],
      [-1.981,0.666,9.325],
      [-2.478,-1.508,6.853],
      [1.577,-2.44,6.848],
      [2.174,1.601,7.338],
      [0.431,0.117,9.326],
    ],
    faces: [
      [4,0,1],
      [5,2,6],
      [6,3,4],
      [4,1,5],
      [5,6,4],
      [3,8,4],
      [7,4,8],
      [9,2,5],
      [5,10,9],
      [12,1,0],
      [1,12,11],
      [2,9,6],
      [13,6,9],
      [6,13,8],
      [8,3,6],
      [4,7,12],
      [12,0,4],
      [11,5,1],
      [5,11,10],
      [7,8,13],
      [13,14,7],
      [13,9,14],
      [10,14,9],
      [7,11,12],
      [11,7,14],
      [11,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.487,1.516],[-1.572,2.444]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.23,0.72],[5.31,7.24,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.572,2.444],[-2.479,-1.523]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.19,0.72],[5.27,7.15,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175907-amsterdam",
  name: "Pand 12175907 (Amsterdam)",
  description: "Pand 12175907 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
