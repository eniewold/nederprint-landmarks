// Sint Geertruidensteeg 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012240392",
  origin: [121335.22,487586.19],
  groundHeight: 43.658,
  groundSamplePoints: [[-0.735,3.536],[1.001,3.889],[-2.47,3.184],[-0.943,4.566]],
  groundNapM: 0.668,
  parts: [
  {
    vertices: [
      [3.908,-1.531,-0.55],
      [-2.974,-2.928,-0.55],
      [-3.937,1.494,-0.55],
      [3.007,2.904,-0.55],
      [-3.274,1.629,-0.55],
      [-2.397,-2.811,-0.55],
      [3.007,2.904,6.59],
      [-3.274,1.629,5.488],
      [-3.274,1.629,7.741],
      [3.908,-1.531,6.627],
      [-3.937,1.494,4.497],
      [-2.974,-2.928,4.582],
      [-2.397,-2.811,5.445],
      [-2.397,-2.811,7.783],
    ],
    faces: [
      [1,2,4],
      [4,3,0],
      [5,1,4],
      [4,0,5],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [3,6,0],
      [9,0,6],
      [10,2,1],
      [1,11,10],
      [2,10,4],
      [7,4,10],
      [13,7,12],
      [7,13,8],
      [12,5,0],
      [12,9,13],
      [9,12,0],
      [11,1,5],
      [5,12,11],
      [6,8,9],
      [13,9,8],
      [10,12,7],
      [12,10,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.006,2.918],[-3.938,1.509]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.04,0.697],[4.23,5.99,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 6.63,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-geertruidensteeg-12-amsterdam",
  name: "Sint Geertruidensteeg 12 (Amsterdam)",
  description: "Sint Geertruidensteeg 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005011?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
