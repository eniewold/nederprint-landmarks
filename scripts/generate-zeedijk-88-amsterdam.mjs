// Zeedijk 88 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178001",
  origin: [121842.35,487486.77],
  groundHeight: 45.024,
  groundSamplePoints: [[4.971,-2.584],[4.716,-3.3],[5.226,-1.87],[5.959,-2.937]],
  groundNapM: 2.034,
  parts: [
  {
    vertices: [
      [-4.395,0.935,-0.55],
      [-3.971,1.881,-0.55],
      [-3.093,3.434,-0.55],
      [4.21,-0.697,-0.55],
      [3.189,-3.557,-0.55],
      [3.765,-1.945,-0.55],
      [3.403,-2.959,-0.55],
      [2.213,-2.979,-0.55],
      [-3.743,2.284,-0.55],
      [-3.971,1.881,10.276],
      [-4.395,0.935,8.582],
      [2.213,-2.979,8.341],
      [4.21,-0.697,8.865],
      [-3.093,3.434,8.802],
      [-3.743,2.284,11.038],
      [2.213,-2.979,10.517],
      [2.866,-2.654,9.335],
      [3.189,-3.557,10.557],
      [3.403,-2.959,9.334],
      [3.765,-1.945,11.075],
    ],
    faces: [
      [7,3,5],
      [7,6,4],
      [1,7,0],
      [3,7,8],
      [3,8,2],
      [7,5,6],
      [8,7,1],
      [10,1,0],
      [1,10,9],
      [11,0,7],
      [0,11,10],
      [2,13,3],
      [12,3,13],
      [13,2,8],
      [8,14,13],
      [9,8,1],
      [8,9,14],
      [15,16,11],
      [11,7,4],
      [11,17,15],
      [17,11,4],
      [6,18,4],
      [17,4,18],
      [5,19,18],
      [18,6,5],
      [3,12,5],
      [19,5,12],
      [16,15,17],
      [17,18,16],
      [11,14,9],
      [9,10,11],
      [16,18,19],
      [16,14,11],
      [14,16,19],
      [13,14,19],
      [19,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.189,-3.561],[4.209,-0.701]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.81,3.3,0.72],[4.04,5.96,0.65],[6.87,8.79,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 9.7,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-88-amsterdam",
  name: "Zeedijk 88 (Amsterdam)",
  description: "Zeedijk 88 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02852/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
