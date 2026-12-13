// Pand 100092374 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100100092374",
  origin: [121997.51,487588.76],
  groundHeight: 44.405,
  groundSamplePoints: [[1.369,-2.791],[1.601,-2.642],[1.847,-2.145],[0.891,-3.437]],
  groundNapM: 1.415,
  parts: [
  {
    vertices: [
      [1.238,-0.692,-0.55],
      [-0.673,-3.277,-0.55],
      [-4.162,-0.699,-0.55],
      [-1.836,3.933,-0.55],
      [5.646,-1.345,-0.55],
      [4.773,-2.525,-0.55],
      [3.94,-1.908,-0.55],
      [3.566,-2.414,-0.55],
      [-0.673,-3.277,3.35],
      [1.238,-0.692,3.261],
      [-4.162,-0.699,3.95],
      [-1.836,3.933,3.931],
      [3.566,-2.414,2.861],
      [3.94,-1.908,2.844],
      [4.773,-2.525,2.7],
      [5.646,-1.345,2.66],
    ],
    faces: [
      [0,1,2],
      [6,4,5],
      [6,7,0],
      [0,2,3],
      [0,4,6],
      [4,0,3],
      [0,9,1],
      [8,1,9],
      [8,2,1],
      [2,8,10],
      [11,3,2],
      [2,10,11],
      [12,0,7],
      [0,12,9],
      [6,13,7],
      [12,7,13],
      [14,6,5],
      [6,14,13],
      [4,15,5],
      [14,5,15],
      [3,11,15],
      [15,4,3],
      [13,14,15],
      [9,12,13],
      [10,8,9],
      [13,15,9],
      [11,10,9],
      [11,9,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.672,-3.281],[1.239,-0.696]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.68,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-100092374-amsterdam",
  name: "Pand 100092374 (Amsterdam)",
  description: "Pand 100092374 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
