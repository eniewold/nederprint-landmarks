// Korte Leidsedwarsstraat 107 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169652",
  origin: [120753.82,486317.56],
  groundHeight: 44.046,
  groundSamplePoints: [[-8.18,-10.152],[-7.639,-10.792],[-8.72,-9.512],[-8.981,-10.83]],
  groundNapM: 1.056,
  parts: [
  {
    vertices: [
      [-0.708,-1.413,-0.55],
      [-4.805,3.41,-0.55],
      [1.556,8.938,-0.55],
      [1.868,8.574,-0.55],
      [7.558,1.495,-0.55],
      [-6.066,-10.567,-0.55],
      [-8.23,-8.008,-0.55],
      [0.577,-4.686,-0.55],
      [-1.3,-1.931,-0.55],
      [-4.805,3.41,3.37],
      [-0.708,-1.413,3.39],
      [1.868,8.574,3.529],
      [1.556,8.938,3.527],
      [7.558,1.495,3.553],
      [-1.3,-1.931,3.375],
      [0.577,-4.686,8.765],
      [0.577,-4.686,3.379],
      [-1.3,-1.931,8.632],
      [-8.23,-8.008,8.753],
      [-6.066,-10.567,8.884],
    ],
    faces: [
      [3,1,2],
      [0,3,4],
      [6,7,5],
      [7,6,8],
      [1,3,0],
      [0,7,8],
      [7,0,4],
      [9,1,0],
      [0,10,9],
      [2,12,3],
      [11,3,12],
      [1,9,2],
      [12,2,9],
      [3,11,4],
      [13,4,11],
      [8,14,0],
      [10,0,14],
      [14,17,16],
      [15,16,17],
      [6,18,14],
      [14,8,6],
      [17,14,18],
      [18,6,5],
      [5,19,18],
      [16,7,4],
      [4,13,16],
      [16,5,7],
      [16,15,19],
      [5,16,19],
      [10,14,16],
      [12,9,11],
      [13,11,10],
      [10,16,13],
      [10,11,9],
      [17,18,15],
      [19,15,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.23,-8.001],[-6.067,-10.56]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.67,0.72],[5.75,8.1,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.74,
    sill: true,
    ledge: 5.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-leidsedwarsstraat-107-amsterdam",
  name: "Korte Leidsedwarsstraat 107 (Amsterdam)",
  description: "Korte Leidsedwarsstraat 107 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01572/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004079?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
