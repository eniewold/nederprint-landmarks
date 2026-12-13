// Dirk van Hasseltssteeg 55 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170983",
  origin: [121372.35,487650.88],
  groundHeight: 43.939,
  groundSamplePoints: [[-0.492,4.423],[0.346,4.527],[-1.329,4.32],[-0.62,5.465]],
  groundNapM: 0.949,
  parts: [
  {
    vertices: [
      [1.35,3.275,-0.55],
      [2.003,-2.917,-0.55],
      [-1.361,-3.281,-0.55],
      [-2.001,2.861,-0.55],
      [-1.941,2.851,-0.55],
      [1.532,1.542,-0.55],
      [-1.821,1.136,-0.55],
      [-1.941,2.851,10.205],
      [-2.001,2.861,10.176],
      [1.35,3.275,10.208],
      [1.532,1.542,12.928],
      [-1.821,1.136,12.884],
      [-1.361,-3.281,12.863],
      [2.003,-2.917,12.906],
    ],
    faces: [
      [6,1,2],
      [6,3,4],
      [4,0,5],
      [1,6,5],
      [6,4,5],
      [3,8,4],
      [7,4,8],
      [4,7,0],
      [9,0,7],
      [0,9,5],
      [10,5,9],
      [8,3,6],
      [6,11,8],
      [12,2,1],
      [1,13,12],
      [12,6,2],
      [6,12,11],
      [5,10,13],
      [13,1,5],
      [7,8,11],
      [10,9,11],
      [7,11,9],
      [11,12,13],
      [13,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.349,3.29],[-2.002,2.877]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.44,0.72],[4.63,6.96,0.65],[7.97,10.31,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.95,
    sill: false,
    ledge: 3.96,
  },
];

await canalBuilding(survey, facades, {
  slug: "dirk-van-hasseltssteeg-55-amsterdam",
  name: "Dirk van Hasseltssteeg 55 (Amsterdam)",
  description: "Dirk van Hasseltssteeg 55 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003271?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
