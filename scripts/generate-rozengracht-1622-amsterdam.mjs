// Rozengracht 16–22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172773",
  origin: [120600.0,487461.07],
  groundHeight: 43.952,
  groundSamplePoints: [[3.276,-8.531],[-0.706,-10.213],[7.259,-6.849],[3.685,-9.498]],
  groundNapM: 0.962,
  parts: [
  {
    vertices: [
      [-5.212,-10.643,-0.55],
      [-10.71,4.384,-0.55],
      [5.51,10.318,-0.55],
      [7.113,5.938,-0.55],
      [10.669,-3.925,-0.55],
      [-9.584,1.306,-0.55],
      [5.51,10.318,3.589],
      [-10.71,4.384,3.589],
      [-9.584,1.306,3.566],
      [7.113,5.938,14.431],
      [7.113,5.938,3.556],
      [-9.584,1.306,14.439],
      [-5.212,-10.643,14.575],
      [10.669,-3.925,14.544],
    ],
    faces: [
      [5,2,3],
      [3,4,0],
      [2,5,1],
      [5,3,0],
      [1,7,6],
      [6,2,1],
      [8,1,5],
      [1,8,7],
      [8,11,9],
      [9,10,8],
      [8,5,0],
      [8,12,11],
      [12,8,0],
      [2,6,10],
      [10,3,2],
      [13,0,4],
      [0,13,12],
      [10,9,13],
      [4,3,10],
      [10,13,4],
      [7,8,6],
      [10,6,8],
      [11,12,9],
      [13,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.214,-10.651],[10.716,-3.924]],
    margin: 0.44,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.74,0.656],[3.93,5.65,0.65],[6.66,8.39,0.65],[9.4,11.13,0.65],[12.14,13.87,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 14.51,
    sill: false,
    ledge: 3.26,
  },
  {
    line: [[5.509,10.309],[-10.711,4.375]],
    margin: 0.44,
    bays: 6,
    entrance: -1,
    storeys: [[0.53,2.91,0.656]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-1622-amsterdam",
  name: "Rozengracht 16–22 (Amsterdam)",
  description: "Rozengracht 16–22 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 6 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01449/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
