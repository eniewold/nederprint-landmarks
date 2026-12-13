// Oude Hoogstraat 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171252",
  origin: [121661.17,487150.53],
  groundHeight: 44.336,
  groundSamplePoints: [[1.496,3.547],[0.982,3.76],[2.009,3.334],[1.898,4.517]],
  groundNapM: 1.346,
  parts: [
  {
    vertices: [
      [-0.049,2.726,-0.55],
      [2.006,1.874,-0.55],
      [0.047,-2.738,-0.55],
      [-2.0,-1.87,-0.55],
      [0.914,2.327,-0.55],
      [-0.959,-2.311,-0.55],
      [0.914,2.327,9.265],
      [-0.049,2.726,7.885],
      [2.006,1.874,7.284],
      [-2.0,-1.87,7.763],
      [-0.959,-2.311,9.26],
      [0.047,-2.738,7.428],
    ],
    faces: [
      [3,0,4],
      [5,1,2],
      [5,3,4],
      [1,5,4],
      [0,7,4],
      [6,4,7],
      [4,6,8],
      [8,1,4],
      [9,3,5],
      [5,10,9],
      [1,8,2],
      [11,2,8],
      [9,0,3],
      [0,9,7],
      [11,5,2],
      [5,11,10],
      [6,9,10],
      [9,6,7],
      [8,6,10],
      [10,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.005,1.874],[-0.049,2.727]],
    margin: 0.38,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.48,0.72],[5.56,7.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-hoogstraat-22-amsterdam",
  name: "Oude Hoogstraat 22 (Amsterdam)",
  description: "Oude Hoogstraat 22 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_03-29-47_02976/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004760?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
