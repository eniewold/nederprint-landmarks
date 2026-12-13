// Zeedijk 82 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012571542",
  origin: [121846.88,487497.93],
  groundHeight: 45.049,
  groundSamplePoints: [[4.652,-2.58],[4.041,-3.792],[5.264,-1.368],[5.59,-3.053]],
  groundNapM: 2.059,
  parts: [
  {
    vertices: [
      [-4.566,-0.481,-0.55],
      [-2.383,4.399,-0.55],
      [4.67,0.456,-0.55],
      [2.225,-4.392,-0.55],
      [-1.008,-2.531,-0.55],
      [-4.139,0.472,-0.55],
      [-3.724,1.4,-0.55],
      [-3.248,2.464,-0.55],
      [3.726,-1.417,-0.55],
      [3.299,-2.263,-0.55],
      [-3.724,1.4,14.413],
      [-4.139,0.472,13.278],
      [4.67,0.456,11.939],
      [-2.383,4.399,11.965],
      [-3.248,2.464,14.393],
      [-4.566,-0.481,13.288],
      [-1.008,-2.531,11.897],
      [-1.008,-2.531,13.258],
      [3.726,-1.417,14.347],
      [-0.313,-1.53,13.245],
      [2.225,-4.392,11.699],
      [3.299,-2.263,14.364],
    ],
    faces: [
      [5,4,0],
      [8,7,2],
      [7,1,2],
      [4,8,9],
      [4,9,3],
      [4,7,8],
      [6,4,5],
      [7,4,6],
      [11,6,5],
      [6,11,10],
      [1,13,12],
      [12,2,1],
      [13,1,7],
      [7,14,13],
      [11,5,0],
      [0,15,11],
      [16,0,4],
      [16,17,15],
      [0,16,15],
      [2,12,8],
      [18,8,12],
      [14,7,6],
      [6,10,14],
      [16,19,17],
      [9,21,20],
      [20,3,9],
      [8,18,9],
      [21,9,18],
      [20,4,3],
      [4,20,16],
      [11,15,17],
      [17,19,11],
      [16,20,19],
      [10,11,19],
      [21,19,20],
      [21,10,19],
      [10,21,18],
      [18,14,10],
      [12,13,18],
      [14,18,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.224,-4.396],[4.67,0.452]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.38,0.587],[4.46,6.33,0.58],[7.23,9.11,0.58],[10.01,11.88,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 12.52,
    sill: true,
    ledge: 3.9,
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-82-amsterdam",
  name: "Zeedijk 82 (Amsterdam)",
  description: "Zeedijk 82 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02850/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005558?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
