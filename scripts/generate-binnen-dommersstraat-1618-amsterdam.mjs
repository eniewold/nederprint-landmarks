// Binnen Dommersstraat 16–18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173476",
  origin: [120824.95,488460.29],
  groundHeight: 43.916,
  groundSamplePoints: [[-6.656,6.14],[-6.197,6.642],[-7.114,5.637],[-7.431,6.847]],
  groundNapM: 0.926,
  parts: [
  {
    vertices: [
      [4.461,-5.826,-0.55],
      [-6.575,4.228,-0.55],
      [-4.74,6.239,-0.55],
      [-3.41,5.024,-0.55],
      [-4.132,4.233,-0.55],
      [-2.573,2.813,-0.55],
      [-1.852,3.604,-0.55],
      [6.215,-3.741,-0.55],
      [6.215,-3.741,8.757],
      [0.931,1.07,-0.55],
      [-1.034,-0.821,-0.55],
      [0.931,1.07,3.397],
      [0.931,1.07,8.724],
      [-2.573,2.813,3.624],
      [-4.132,4.233,3.753],
      [-1.034,-0.821,3.405],
      [-1.034,-0.821,8.765],
      [-3.41,5.024,3.753],
      [-4.74,6.239,3.863],
      [-6.575,4.228,3.86],
      [4.461,-5.826,8.799],
      [-1.852,3.604,3.625],
    ],
    faces: [
      [5,6,9],
      [9,7,0],
      [5,1,4],
      [4,2,3],
      [10,9,0],
      [2,4,1],
      [9,10,5],
      [1,5,10],
      [11,12,8],
      [7,9,11],
      [11,8,7],
      [4,14,13],
      [13,5,4],
      [15,16,12],
      [12,11,15],
      [3,17,14],
      [14,4,3],
      [19,2,1],
      [2,19,18],
      [7,8,0],
      [20,0,8],
      [15,1,10],
      [1,15,19],
      [15,10,0],
      [15,20,16],
      [20,15,0],
      [2,18,17],
      [17,3,2],
      [6,21,11],
      [11,9,6],
      [13,6,5],
      [6,13,21],
      [8,12,20],
      [16,20,12],
      [15,11,13],
      [17,18,14],
      [21,13,11],
      [19,14,18],
      [15,13,19],
      [14,19,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.459,-5.83],[6.214,-3.745]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.7,0.72],[3.89,5.48,0.65],[6.49,8.09,0.65]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "binnen-dommersstraat-1618-amsterdam",
  name: "Binnen Dommersstraat 16–18 (Amsterdam)",
  description: "Binnen Dommersstraat 16–18 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00025/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002941?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
