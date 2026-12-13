// Halvemaansteeg 12 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179809",
  origin: [121526.94,486636.37],
  groundHeight: 43.593,
  groundSamplePoints: [[3.935,0.34],[4.041,-0.775],[3.829,1.455],[4.98,0.439]],
  groundNapM: 0.603,
  parts: [
  {
    vertices: [
      [-2.343,2.179,-0.55],
      [2.38,2.448,-0.55],
      [2.802,-2.011,-0.55],
      [-2.819,-2.328,-0.55],
      [2.38,2.448,10.935],
      [-2.343,2.179,10.93],
      [2.802,-2.011,10.873],
      [-2.819,-2.328,10.866],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.802,-2.017],[2.38,2.443]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.95,0.72],[5.03,7.17,0.58],[8.07,10.21,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 10.85,
    sill: true,
    ledge: 4.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "halvemaansteeg-12-amsterdam",
  name: "Halvemaansteeg 12 (Amsterdam)",
  description: "Halvemaansteeg 12 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03439/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003330?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
