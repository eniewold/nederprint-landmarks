// Pand 12179604 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179604",
  origin: [121452.62,487976.29],
  groundHeight: 43.784,
  groundSamplePoints: [[2.874,1.255],[2.545,2.134],[3.203,0.375],[3.857,1.623]],
  groundNapM: 0.794,
  parts: [
  {
    vertices: [
      [-1.94,1.01,-0.55],
      [0.952,2.535,-0.55],
      [2.269,-0.983,-0.55],
      [-1.479,-2.386,-0.55],
      [1.691,0.559,-0.55],
      [-1.653,-1.105,-0.55],
      [-1.326,1.334,-0.55],
      [-0.92,-0.268,10.881],
      [-0.92,-0.268,10.351],
      [-0.92,-0.268,9.062],
      [-1.326,1.334,6.756],
      [-1.326,1.334,8.643],
      [0.113,-0.226,9.647],
      [-1.653,-1.105,9.682],
      [-1.479,-2.386,7.695],
      [-1.94,1.01,8.541],
      [-1.653,-1.105,11.297],
      [0.952,2.535,6.622],
      [2.269,-0.983,6.953],
      [1.691,0.559,9.615],
      [-0.813,-0.687,11.467],
      [-0.813,-0.687,9.665],
    ],
    faces: [
      [5,2,3],
      [6,5,0],
      [4,6,1],
      [2,5,4],
      [6,4,5],
      [10,11,9],
      [8,9,11],
      [7,8,11],
      [8,12,9],
      [14,5,3],
      [5,14,13],
      [15,0,5],
      [13,16,15],
      [15,5,13],
      [0,15,10],
      [10,6,0],
      [11,10,15],
      [6,10,17],
      [17,1,6],
      [18,3,2],
      [3,18,14],
      [4,19,18],
      [18,2,4],
      [1,17,4],
      [19,4,17],
      [8,7,20],
      [20,21,8],
      [16,13,21],
      [21,20,16],
      [11,15,7],
      [16,20,7],
      [16,7,15],
      [9,12,17],
      [17,10,9],
      [19,17,12],
      [21,13,14],
      [12,18,19],
      [12,8,21],
      [18,12,14],
      [14,12,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.268,-0.978],[0.951,2.541]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.17,0.72],[5.25,7.12,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179604-amsterdam",
  name: "Pand 12179604 (Amsterdam)",
  description: "Pand 12179604 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
