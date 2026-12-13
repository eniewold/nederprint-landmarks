// Bergstraat 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176002",
  origin: [121089.36,487630.62],
  groundHeight: 43.639,
  groundSamplePoints: [[2.954,2.891],[2.337,3.311],[3.571,2.471],[3.416,1.974]],
  groundNapM: 0.649,
  parts: [
  {
    vertices: [
      [-0.23,3.477,-0.55],
      [0.348,4.351,-0.55],
      [1.572,3.541,-0.55],
      [0.96,2.622,-0.55],
      [3.39,1.008,-0.55],
      [3.43,0.943,-0.55],
      [0.142,-3.899,-0.55],
      [-3.5,-1.338,-0.55],
      [-1.361,1.812,-0.55],
      [2.301,-0.719,-0.55],
      [-1.361,1.812,13.677],
      [-3.5,-1.338,7.827],
      [3.43,0.943,10.696],
      [3.39,1.008,10.649],
      [0.96,2.622,10.705],
      [1.572,3.541,9.05],
      [0.348,4.351,9.082],
      [-0.23,3.477,10.653],
      [0.142,-3.899,7.803],
      [2.301,-0.719,13.711],
    ],
    faces: [
      [0,1,2],
      [9,4,5],
      [9,6,7],
      [3,0,2],
      [4,9,3],
      [9,7,8],
      [0,3,8],
      [3,9,8],
      [11,8,7],
      [8,11,10],
      [4,13,5],
      [12,5,13],
      [2,15,3],
      [14,3,15],
      [3,14,13],
      [13,4,3],
      [16,1,0],
      [0,17,16],
      [1,16,15],
      [15,2,1],
      [18,7,6],
      [7,18,11],
      [9,19,18],
      [18,6,9],
      [5,12,9],
      [19,9,12],
      [17,0,8],
      [8,10,17],
      [18,19,10],
      [10,11,18],
      [15,16,14],
      [12,13,14],
      [10,19,14],
      [17,14,16],
      [12,14,19],
      [10,14,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.429,0.935],[0.96,2.615]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.18,0.72],[5.26,7.59,0.58],[8.49,10.82,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.46,
    sill: true,
    ledge: 4.7,
  },
];

await canalBuilding(survey, facades, {
  slug: "bergstraat-11-amsterdam",
  name: "Bergstraat 11 (Amsterdam)",
  description: "Bergstraat 11 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002518?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
