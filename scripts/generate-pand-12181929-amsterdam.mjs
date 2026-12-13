// Pand 12181929 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181929",
  origin: [122194.8,487396.84],
  groundHeight: 44.561,
  groundSamplePoints: [[8.063,-7.445],[7.291,-8.294],[8.836,-6.596],[8.84,-8.152]],
  groundNapM: 1.571,
  parts: [
  {
    vertices: [
      [-8.621,4.853,-0.55],
      [-5.5,8.22,-0.55],
      [8.611,-4.843,-0.55],
      [5.52,-8.239,-0.55],
      [-8.439,4.685,-0.55],
      [-5.716,7.989,-0.55],
      [-1.727,4.728,-0.55],
      [-4.883,1.393,-0.55],
      [-5.716,7.989,16.495],
      [-5.716,7.989,5.102],
      [-8.621,4.853,9.551],
      [-5.5,8.22,5.114],
      [-8.439,4.685,4.936],
      [-4.883,1.393,4.69],
      [-8.439,4.685,9.532],
      [-4.883,1.393,7.824],
      [5.52,-8.239,7.287],
      [8.611,-4.843,7.356],
      [-4.92,7.256,16.421],
      [-4.92,7.256,5.047],
      [-1.727,4.728,4.852],
      [-1.727,4.728,7.889],
    ],
    faces: [
      [6,2,3],
      [4,0,5],
      [5,1,6],
      [6,3,7],
      [7,4,5],
      [5,6,7],
      [9,5,0],
      [9,10,8],
      [10,9,0],
      [9,1,5],
      [1,9,11],
      [13,4,7],
      [4,13,12],
      [12,0,4],
      [12,14,10],
      [0,12,10],
      [13,7,3],
      [13,16,15],
      [16,13,3],
      [2,17,16],
      [16,3,2],
      [9,8,18],
      [18,19,9],
      [1,11,20],
      [20,6,1],
      [20,21,17],
      [2,6,20],
      [20,17,2],
      [15,20,13],
      [20,15,21],
      [14,12,19],
      [19,18,14],
      [16,17,21],
      [21,15,16],
      [11,9,19],
      [12,13,19],
      [20,11,19],
      [20,19,13],
      [14,18,8],
      [8,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.52,-8.234],[8.61,-4.839]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.9,0.72],[4.98,6.64,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.28,
    sill: true,
    ledge: 4.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181929-amsterdam",
  name: "Pand 12181929 (Amsterdam)",
  description: "Pand 12181929 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
