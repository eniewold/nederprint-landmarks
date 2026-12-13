// Korte Lepelstraat 93 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181270",
  origin: [122518.66,486307.17],
  groundHeight: 44.138,
  groundSamplePoints: [[2.112,-7.152],[0.899,-7.51],[3.326,-6.795],[2.409,-8.16]],
  groundNapM: 1.148,
  parts: [
  {
    vertices: [
      [4.154,-5.14,-0.55],
      [-0.699,-6.571,-0.55],
      [-4.154,5.144,-0.55],
      [0.7,6.573,-0.55],
      [1.109,5.186,-0.55],
      [3.857,-4.132,-0.55],
      [-1.009,-5.52,-0.55],
      [-3.734,3.72,-0.55],
      [-3.734,3.72,16.816],
      [-1.009,-5.52,16.754],
      [-4.154,5.144,13.321],
      [0.7,6.573,13.365],
      [1.109,5.186,16.773],
      [-0.699,-6.571,13.966],
      [4.154,-5.14,14.039],
      [3.857,-4.132,16.711],
    ],
    faces: [
      [1,5,0],
      [5,1,6],
      [4,2,3],
      [5,6,4],
      [2,4,7],
      [7,4,6],
      [9,7,6],
      [7,9,8],
      [10,2,7],
      [7,8,10],
      [2,10,3],
      [11,3,10],
      [3,11,4],
      [12,4,11],
      [13,6,1],
      [6,13,9],
      [13,1,0],
      [0,14,13],
      [4,12,15],
      [15,5,4],
      [5,15,14],
      [14,0,5],
      [10,8,11],
      [12,11,8],
      [8,9,12],
      [15,12,9],
      [13,15,9],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.696,-6.573],[4.157,-5.142]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.21,0.55],[5.29,7.81,0.55],[8.71,11.22,0.55],[12.12,14.64,0.55]],
    depth: 0.41,
    arch: 0.35,
    crown: 15.28,
    sill: true,
    ledge: 4.73,
  },
  {
    line: [[0.703,6.571],[-4.15,5.141]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.02,0.55],[5.1,7.43,0.55],[8.33,10.67,0.55],[11.57,13.91,0.55]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-lepelstraat-93-amsterdam",
  name: "Korte Lepelstraat 93 (Amsterdam)",
  description: "Korte Lepelstraat 93 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02622/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005418?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
