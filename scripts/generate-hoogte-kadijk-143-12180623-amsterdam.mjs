// Hoogte Kadijk 143 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180623",
  origin: [123083.11,486819.41],
  groundHeight: 45.666,
  groundSamplePoints: [[-3.863,-6.364],[-2.888,-6.934],[-4.839,-5.794],[-4.393,-7.27]],
  groundNapM: 2.676,
  parts: [
  {
    vertices: [
      [-1.234,-6.34,-0.55],
      [-5.136,-4.06,-0.55],
      [0.257,5.16,-0.55],
      [2.155,4.05,-0.55],
      [3.491,6.334,-0.55],
      [5.494,5.162,-0.55],
      [2.337,4.362,-0.55],
      [4.18,2.915,-0.55],
      [-5.136,-4.06,14.244],
      [-1.234,-6.34,14.247],
      [5.494,5.162,12.152],
      [3.491,6.334,11.991],
      [2.155,4.05,14.117],
      [0.257,5.16,14.115],
      [2.337,4.362,14.112],
      [2.337,4.362,12.103],
      [4.18,2.915,12.28],
      [4.18,2.915,14.118],
      [2.709,3.707,14.117],
      [2.709,3.707,12.167],
    ],
    faces: [
      [3,1,2],
      [5,6,4],
      [6,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [8,1,0],
      [0,9,8],
      [4,11,5],
      [10,5,11],
      [2,13,3],
      [12,3,13],
      [15,6,3],
      [15,12,14],
      [12,15,3],
      [13,2,1],
      [1,8,13],
      [16,17,9],
      [0,7,16],
      [16,9,0],
      [15,14,19],
      [18,19,14],
      [11,4,6],
      [6,15,11],
      [19,18,16],
      [17,16,18],
      [5,10,7],
      [16,7,10],
      [8,9,12],
      [12,13,8],
      [18,14,12],
      [17,18,9],
      [18,12,9],
      [15,19,11],
      [10,11,19],
      [16,10,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.133,-4.058],[-1.231,-6.339]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,4.19,0.72],[4.71,6.97,0.58],[7.87,10.12,0.58],[11.02,13.28,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.2,
    sill: true,
    ledge: 4.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoogte-kadijk-143-12180623-amsterdam",
  name: "Hoogte Kadijk 143 (Amsterdam)",
  description: "Hoogte Kadijk 143 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_00622/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003592?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
