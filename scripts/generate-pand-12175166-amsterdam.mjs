// Pand 12175166 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175166",
  origin: [121341.65,486400.66],
  groundHeight: 44.005,
  groundSamplePoints: [[6.144,-1.615],[6.355,-0.638],[5.933,-2.593],[7.17,-1.837]],
  groundNapM: 1.015,
  parts: [
  {
    vertices: [
      [-5.346,-1.049,-0.55],
      [-4.501,2.863,-0.55],
      [-2.063,2.304,-0.55],
      [-0.876,3.059,-0.55],
      [2.048,2.39,-0.55],
      [2.783,1.196,-0.55],
      [5.248,0.63,-0.55],
      [4.402,-3.279,-0.55],
      [4.402,-3.279,3.101],
      [5.248,0.63,3.099],
      [2.783,1.196,3.101],
      [2.048,2.39,3.101],
      [-0.876,3.059,3.102],
      [-5.346,-1.049,3.106],
      [-2.063,2.304,3.103],
      [-4.501,2.863,3.105],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [5,0,2],
      [3,5,2],
      [0,5,7],
      [6,9,7],
      [8,7,9],
      [5,10,9],
      [9,6,5],
      [4,11,10],
      [10,5,4],
      [3,12,11],
      [11,4,3],
      [8,0,7],
      [0,8,13],
      [2,14,12],
      [12,3,2],
      [1,15,14],
      [14,2,1],
      [15,1,0],
      [0,13,15],
      [11,12,10],
      [8,9,10],
      [15,13,14],
      [14,10,12],
      [14,13,10],
      [8,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.402,-3.285],[5.247,0.625]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.42,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-4.502,2.856],[-5.347,-1.055]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.43,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12175166-amsterdam",
  name: "Pand 12175166 (Amsterdam)",
  description: "Pand 12175166 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
