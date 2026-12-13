// Pand 12175707 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175707",
  origin: [121107.44,488617.85],
  groundHeight: 44.386,
  groundSamplePoints: [[3.192,-0.287],[3.134,-0.944],[3.25,0.371],[4.238,-0.379]],
  groundNapM: 1.396,
  parts: [
  {
    vertices: [
      [1.727,-1.492,-0.55],
      [-0.643,-1.283,-0.55],
      [-0.629,-1.047,-0.55],
      [-1.78,-1.182,-0.55],
      [-1.958,-1.166,-0.55],
      [-1.726,1.465,-0.55],
      [1.962,1.138,-0.55],
      [-0.484,1.355,-0.55],
      [-0.629,-1.047,2.758],
      [-0.643,-1.283,2.77],
      [-1.78,-1.182,2.241],
      [-1.726,1.465,2.058],
      [-1.958,-1.166,2.157],
      [1.727,-1.492,2.47],
      [1.962,1.138,2.327],
      [-0.484,1.355,2.637],
    ],
    faces: [
      [2,7,6],
      [2,0,1],
      [5,3,4],
      [2,5,7],
      [0,2,6],
      [5,2,3],
      [8,2,1],
      [1,9,8],
      [10,3,2],
      [2,8,10],
      [11,5,4],
      [4,12,11],
      [12,4,3],
      [3,10,12],
      [6,14,0],
      [13,0,14],
      [7,15,14],
      [14,6,7],
      [13,1,0],
      [1,13,9],
      [5,11,7],
      [15,7,11],
      [13,14,8],
      [8,9,13],
      [15,8,14],
      [10,8,11],
      [11,12,10],
      [15,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.731,-1.483],[1.964,1.148]],
    margin: 0.41,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.75,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.955,-1.157],[1.731,-1.483]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175707-amsterdam",
  name: "Pand 12175707 (Amsterdam)",
  description: "Pand 12175707 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
