// Heisteeg 3 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177208",
  origin: [121030.27,486883.13],
  groundHeight: 44.524,
  groundSamplePoints: [[-1.219,3.688],[-0.484,3.892],[-1.955,3.485],[-1.499,4.7]],
  groundNapM: 1.534,
  parts: [
  {
    vertices: [
      [2.382,-1.936,-0.55],
      [-0.705,-2.801,-0.55],
      [-2.33,1.965,-0.55],
      [0.612,2.779,-0.55],
      [-2.24,1.7,-0.55],
      [-0.737,2.405,-0.55],
      [0.956,-2.336,-0.55],
      [-0.174,-2.652,-0.55],
      [0.612,2.779,6.282],
      [-0.737,2.405,8.405],
      [-2.33,1.965,6.316],
      [-2.24,1.7,6.32],
      [-2.036,1.77,8.474],
      [-2.036,1.77,6.594],
      [-2.24,1.7,8.495],
      [2.382,-1.936,6.332],
      [-0.705,-2.801,8.598],
      [0.956,-2.336,8.578],
      [-0.174,-2.652,7.096],
      [-0.174,-2.652,8.545],
    ],
    faces: [
      [4,2,5],
      [6,3,0],
      [5,7,4],
      [7,1,4],
      [3,6,5],
      [7,5,6],
      [5,9,8],
      [8,3,5],
      [10,2,4],
      [4,11,10],
      [11,14,13],
      [12,13,14],
      [3,8,0],
      [15,0,8],
      [11,4,1],
      [11,16,14],
      [16,11,1],
      [2,10,5],
      [9,5,10],
      [15,6,0],
      [6,15,17],
      [18,1,7],
      [18,19,16],
      [1,18,16],
      [13,12,18],
      [19,18,12],
      [18,7,6],
      [6,17,18],
      [8,9,15],
      [17,15,9],
      [14,16,12],
      [19,12,16],
      [13,17,9],
      [13,10,11],
      [17,13,18],
      [10,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.612,2.794],[-2.33,1.98]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.79,0.72],[4.87,6.46,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.1,
    sill: true,
    ledge: 4.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "heisteeg-3-amsterdam",
  name: "Heisteeg 3 (Amsterdam)",
  description: "Heisteeg 3 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003364?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
