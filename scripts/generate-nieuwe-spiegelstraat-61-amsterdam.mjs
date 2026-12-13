// Nieuwe Spiegelstraat 61 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177153",
  origin: [121027.93,486237.13],
  groundHeight: 44.156,
  groundSamplePoints: [[-6.431,3.633],[-7.142,2.383],[-5.72,4.883],[-7.344,4.152]],
  groundNapM: 1.166,
  parts: [
  {
    vertices: [
      [-3.836,5.459,-0.55],
      [5.962,0.087,-0.55],
      [4.662,-5.758,-0.55],
      [-6.64,0.437,-0.55],
      [5.324,0.437,-0.55],
      [5.442,-2.251,-0.55],
      [1.881,-4.233,-0.55],
      [-6.542,0.704,-0.55],
      [5.442,-2.251,4.256],
      [5.962,0.087,4.386],
      [5.442,-2.251,9.079],
      [3.859,-1.55,3.964],
      [3.859,-1.55,9.149],
      [3.859,-1.55,12.701],
      [5.324,0.437,4.269],
      [5.324,0.437,12.727],
      [-3.836,5.459,12.554],
      [4.662,-5.758,8.998],
      [1.881,-4.233,9.131],
      [1.881,-4.233,12.667],
      [-6.542,0.704,12.507],
      [-6.64,0.437,12.506],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [6,3,7],
      [6,0,4],
      [4,5,6],
      [0,6,7],
      [1,9,8],
      [8,5,1],
      [11,12,8],
      [10,8,12],
      [14,15,12],
      [12,11,14],
      [13,12,15],
      [0,16,14],
      [14,4,0],
      [15,14,16],
      [8,10,17],
      [2,5,8],
      [8,17,2],
      [17,6,2],
      [6,17,18],
      [4,14,1],
      [9,1,14],
      [12,13,19],
      [19,18,12],
      [20,0,7],
      [0,20,16],
      [21,7,3],
      [7,21,20],
      [18,3,6],
      [18,19,21],
      [3,18,21],
      [11,8,9],
      [9,14,11],
      [17,10,18],
      [12,18,10],
      [16,20,13],
      [13,15,16],
      [21,19,20],
      [13,20,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.836,5.465],[-6.68,0.465]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.58,2.98,0.614],[4.41,6.31,0.614],[7.32,9.21,0.614],[10.22,12.12,0.614]],
    depth: 0.41,
    arch: 0,
    crown: 12.48,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-spiegelstraat-61-amsterdam",
  name: "Nieuwe Spiegelstraat 61 (Amsterdam)",
  description: "Nieuwe Spiegelstraat 61 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00247/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
