// Pand 12178080 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178080",
  origin: [121760.17,486204.28],
  groundHeight: 43.928,
  groundSamplePoints: [[3.068,0.394],[2.311,2.938],[3.825,-2.151],[4.075,0.693]],
  groundNapM: 0.938,
  parts: [
  {
    vertices: [
      [-3.148,4.1,-0.55],
      [0.262,5.098,-0.55],
      [3.287,-5.079,-0.55],
      [1.347,-5.657,-0.55],
      [0.613,-3.023,-0.55],
      [-1.15,-3.484,-0.55],
      [1.866,-0.299,-0.55],
      [-1.711,-1.356,-0.55],
      [1.866,-0.299,5.884],
      [1.866,-0.299,3.211],
      [0.262,5.098,5.973],
      [-1.221,-0.668,5.862],
      [-1.221,-0.668,3.2],
      [0.613,-3.023,2.862],
      [1.347,-5.657,2.5],
      [3.287,-5.079,2.553],
      [-3.148,4.1,5.938],
      [-1.15,-3.484,2.822],
      [-1.711,-1.356,3.114],
      [-1.711,-1.356,5.847],
    ],
    faces: [
      [4,2,3],
      [4,5,7],
      [6,0,1],
      [2,4,6],
      [0,6,7],
      [7,6,4],
      [1,10,9],
      [9,6,1],
      [8,9,10],
      [11,12,9],
      [9,8,11],
      [14,4,3],
      [4,14,13],
      [14,3,2],
      [2,15,14],
      [0,16,1],
      [10,1,16],
      [17,5,4],
      [4,13,17],
      [6,9,15],
      [15,2,6],
      [18,0,7],
      [18,19,16],
      [0,18,16],
      [17,7,5],
      [7,17,18],
      [12,11,19],
      [19,18,12],
      [10,16,11],
      [11,8,10],
      [19,11,16],
      [15,9,13],
      [13,14,15],
      [18,17,13],
      [12,13,9],
      [12,18,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.287,-5.08],[0.261,5.098]],
    margin: 0.44,
    bays: 5,
    entrance: -1,
    storeys: [[0.53,2.13,0.517]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12178080-amsterdam",
  name: "Pand 12178080 (Amsterdam)",
  description: "Pand 12178080 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 5 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
