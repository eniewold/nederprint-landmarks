// Zandstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178115",
  origin: [121755.63,487032.12],
  groundHeight: 43.96,
  groundSamplePoints: [[1.338,3.053],[0.59,3.336],[2.087,2.771],[1.709,4.036]],
  groundNapM: 0.97,
  parts: [
  {
    vertices: [
      [-0.636,2.357,-0.55],
      [2.359,1.226,-0.55],
      [0.254,-2.424,-0.55],
      [-2.14,-1.374,-0.55],
      [2.359,1.226,8.542],
      [-0.636,2.357,8.578],
      [0.254,-2.424,8.54],
      [-2.14,-1.374,8.571],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.358,1.225],[-0.636,2.356]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.55,0.72],[5.63,7.87,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 8.51,
    sill: true,
    ledge: 5.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "zandstraat-10-amsterdam",
  name: "Zandstraat 10 (Amsterdam)",
  description: "Zandstraat 10 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_03199/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005552?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
