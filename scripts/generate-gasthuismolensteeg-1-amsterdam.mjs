// Gasthuismolensteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177350",
  origin: [121000.56,487259.75],
  groundHeight: 44.592,
  groundSamplePoints: [[0.472,3.666],[-0.72,3.817],[1.664,3.516],[0.603,4.708]],
  groundNapM: 1.602,
  parts: [
  {
    vertices: [
      [2.514,1.861,-0.55],
      [2.54,2.059,-0.55],
      [2.689,2.041,-0.55],
      [2.148,-2.519,-0.55],
      [-2.624,-1.954,-0.55],
      [-2.081,2.643,-0.55],
      [0.456,2.322,-0.55],
      [0.432,2.124,-0.55],
      [2.46,0.114,-0.55],
      [-2.32,0.627,-0.55],
      [2.514,1.861,13.527],
      [0.432,2.124,13.514],
      [2.54,2.059,13.223],
      [2.689,2.041,13.224],
      [0.456,2.322,13.211],
      [-2.081,2.643,13.197],
      [-2.32,0.627,16.286],
      [-2.624,-1.954,12.595],
      [2.148,-2.519,12.411],
      [2.46,0.114,16.176],
    ],
    faces: [
      [0,1,2],
      [9,3,4],
      [7,9,5],
      [5,6,7],
      [0,2,8],
      [3,9,8],
      [7,0,8],
      [9,7,8],
      [7,11,0],
      [10,0,11],
      [12,1,0],
      [0,10,12],
      [1,12,2],
      [13,2,12],
      [6,14,7],
      [11,7,14],
      [5,15,6],
      [14,6,15],
      [17,9,4],
      [9,17,16],
      [18,4,3],
      [4,18,17],
      [15,5,9],
      [9,16,15],
      [2,13,8],
      [19,8,13],
      [8,19,18],
      [18,3,8],
      [15,16,11],
      [11,14,15],
      [13,12,10],
      [19,11,16],
      [19,13,10],
      [10,11,19],
      [18,19,16],
      [16,17,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.514,1.847],[-2.082,2.628]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.86,0.72],[4.94,7.16,0.58],[8.06,10.29,0.58],[11.19,13.41,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 14.05,
    sill: true,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "gasthuismolensteeg-1-amsterdam",
  name: "Gasthuismolensteeg 1 (Amsterdam)",
  description: "Gasthuismolensteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01163/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003680?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
