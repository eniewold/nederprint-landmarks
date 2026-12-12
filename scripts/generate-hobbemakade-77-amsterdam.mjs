// Hobbemakade 77 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161623",
  origin: [120852.23,485134.97],
  groundHeight: 43.862,
  groundSamplePoints: [[7.552,1.354],[7.227,0.022],[7.877,2.687],[8.572,1.105]],
  groundNapM: 0.872,
  parts: [
  {
    vertices: [
      [6.889,4.325,-0.55],
      [5.589,-1.005,-0.55],
      [-5.71,-4.197,-0.55],
      [-6.704,0.684,-0.55],
      [-3.551,1.376,-0.55],
      [3.245,-1.667,-0.55],
      [2.55,3.099,-0.55],
      [-3.551,1.376,15.652],
      [-6.704,0.684,15.363],
      [2.55,3.099,16.219],
      [2.55,3.099,15.867],
      [-5.71,-4.197,15.327],
      [3.245,-1.667,15.941],
      [3.245,-1.667,16.16],
      [5.589,-1.005,15.964],
      [6.889,4.325,15.91],
    ],
    faces: [
      [4,2,3],
      [6,0,1],
      [2,4,5],
      [5,6,1],
      [6,5,4],
      [3,8,4],
      [7,4,8],
      [4,7,6],
      [10,6,7],
      [9,10,7],
      [11,2,5],
      [12,13,11],
      [11,5,12],
      [11,3,2],
      [3,11,8],
      [0,15,1],
      [14,1,15],
      [10,9,12],
      [13,12,9],
      [6,10,0],
      [15,0,10],
      [12,5,1],
      [1,14,12],
      [8,11,7],
      [13,9,7],
      [13,7,11],
      [15,10,14],
      [12,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.59,-0.991],[6.89,4.339]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.07,0.72],[4.7,7.44,0.65],[8.45,11.2,0.65],[12.21,14.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.88,
    sill: false,
    ledge: 4.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-77-amsterdam",
  name: "Hobbemakade 77",
  description: "De gevel aan de waterzijde is circa 5,49 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-59-09_00542/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
