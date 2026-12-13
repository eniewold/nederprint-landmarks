// Conradstraat 148 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185407",
  origin: [123942.9,487170.92],
  groundHeight: 43.913,
  groundSamplePoints: [[-4.034,3.972],[-3.28,4.728],[-4.788,3.216],[-4.777,4.714]],
  groundNapM: 0.923,
  parts: [
  {
    vertices: [
      [-4.586,1.509,-0.55],
      [-1.569,4.531,-0.55],
      [4.796,-1.901,-0.55],
      [3.145,-3.554,-0.55],
      [2.438,-2.848,-0.55],
      [1.076,-4.214,-0.55],
      [-1.691,-1.418,-0.55],
      [1.34,1.591,-0.55],
      [-4.586,1.509,14.088],
      [-1.691,-1.418,17.061],
      [1.076,-4.214,12.978],
      [2.438,-2.848,12.993],
      [3.145,-3.554,11.956],
      [4.796,-1.901,11.972],
      [-1.569,4.531,14.086],
      [1.34,1.591,17.073],
    ],
    faces: [
      [7,0,1],
      [4,2,3],
      [4,5,6],
      [0,7,6],
      [2,4,7],
      [4,6,7],
      [8,0,6],
      [6,9,8],
      [10,6,5],
      [6,10,9],
      [12,4,3],
      [4,12,11],
      [2,13,12],
      [12,3,2],
      [14,1,0],
      [0,8,14],
      [4,11,10],
      [10,5,4],
      [7,15,13],
      [13,2,7],
      [1,14,7],
      [15,7,14],
      [11,12,13],
      [9,10,11],
      [13,15,11],
      [9,11,15],
      [8,9,15],
      [15,14,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.57,4.53],[-4.587,1.507]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.7,0.72],[4.84,7.16,0.58],[7.99,10.3,0.58],[11.2,13.51,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.43,
    sill: true,
    ledge: 4.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "conradstraat-148-amsterdam",
  name: "Conradstraat 148 (Amsterdam)",
  description: "Conradstraat 148 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_08-46-57_01900/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003128?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
