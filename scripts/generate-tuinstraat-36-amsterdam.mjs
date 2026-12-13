// Tuinstraat 36 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173386",
  origin: [120773.25,487869.36],
  groundHeight: 43.86,
  groundSamplePoints: [[-2.403,7.473],[-0.551,8.1],[-4.255,6.846],[-2.739,8.468]],
  groundNapM: 0.87,
  parts: [
  {
    vertices: [
      [-5.673,4.948,-0.55],
      [1.735,7.456,-0.55],
      [5.679,-4.936,-0.55],
      [-1.73,-7.442,-0.55],
      [1.058,-6.499,-0.55],
      [-1.506,-7.367,-0.55],
      [-2.163,-5.415,10.887],
      [-2.163,-5.415,7.966],
      [0.171,-4.603,8.062],
      [0.171,-4.603,10.877],
      [-1.73,-7.442,10.892],
      [-1.506,-7.367,7.871],
      [-1.506,-7.367,10.891],
      [5.679,-4.936,10.859],
      [1.735,7.456,10.837],
      [-5.673,4.948,10.87],
      [1.058,-6.499,7.975],
      [1.058,-6.499,10.879],
    ],
    faces: [
      [0,5,3],
      [4,0,1],
      [1,2,4],
      [0,4,5],
      [6,7,8],
      [8,9,6],
      [11,3,5],
      [11,12,10],
      [3,11,10],
      [7,6,12],
      [12,11,7],
      [1,14,2],
      [13,2,14],
      [15,0,3],
      [3,10,15],
      [0,15,14],
      [14,1,0],
      [17,8,16],
      [8,17,9],
      [16,4,2],
      [16,13,17],
      [13,16,2],
      [11,5,4],
      [4,16,11],
      [10,12,6],
      [13,14,9],
      [9,17,13],
      [15,10,6],
      [15,9,14],
      [15,6,9],
      [8,7,11],
      [11,16,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.731,-7.45],[5.677,-4.943]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.68,0.594],[4.87,7.26,0.594]],
    depth: 0.41,
    arch: 0,
    crown: 7.9,
    sill: false,
    ledge: 4.2,
  },
  {
    line: [[1.734,7.448],[-5.674,4.941]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,3.39,0.594],[4.58,6.87,0.594],[7.88,10.16,0.594]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "tuinstraat-36-amsterdam",
  name: "Tuinstraat 36 (Amsterdam)",
  description: "Tuinstraat 36 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00923/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005159?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
