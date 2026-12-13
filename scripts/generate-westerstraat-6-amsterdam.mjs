// Westerstraat 6 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176676",
  origin: [120870.93,488025.66],
  groundHeight: 43.409,
  groundSamplePoints: [[1.223,-4.215],[2.157,-3.946],[0.289,-4.484],[1.513,-5.224]],
  groundNapM: 0.419,
  parts: [
  {
    vertices: [
      [-2.714,2.418,-0.55],
      [1.032,3.458,-0.55],
      [2.717,-2.367,-0.55],
      [-0.956,-3.446,-0.55],
      [-1.02,-3.443,-0.55],
      [1.044,-2.859,-0.55],
      [-0.662,2.988,-0.55],
      [2.717,-2.367,11.431],
      [1.032,3.458,11.41],
      [1.044,-2.859,14.224],
      [-1.02,-3.443,11.205],
      [-0.956,-3.446,11.289],
      [-0.662,2.988,14.227],
      [-2.714,2.418,11.228],
    ],
    faces: [
      [1,2,5],
      [6,3,4],
      [4,0,6],
      [6,1,5],
      [3,6,5],
      [1,8,2],
      [7,2,8],
      [7,5,2],
      [5,7,9],
      [10,4,3],
      [3,11,10],
      [6,12,8],
      [8,1,6],
      [10,0,4],
      [0,10,13],
      [0,13,6],
      [12,6,13],
      [11,3,5],
      [5,9,11],
      [7,8,12],
      [12,9,7],
      [13,9,12],
      [11,13,10],
      [9,13,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.019,-3.456],[2.717,-2.38]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.28,0.72],[4.36,6.17,0.58],[7.07,8.88,0.58],[9.78,11.59,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 12.23,
    sill: true,
    ledge: 3.8,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-6-amsterdam",
  name: "Westerstraat 6 (Amsterdam)",
  description: "Westerstraat 6 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00591/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
