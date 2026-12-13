// Spuistraat 71 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179567",
  origin: [121269.81,487633.25],
  groundHeight: 43.532,
  groundSamplePoints: [[-3.578,2.664],[-4.327,1.77],[-2.829,3.558],[-4.383,3.338]],
  groundNapM: 0.542,
  parts: [
  {
    vertices: [
      [1.319,-3.658,-0.55],
      [-4.04,-0.005,-0.55],
      [-2.188,2.225,-0.55],
      [-2.116,2.169,-0.55],
      [-1.609,2.783,-0.55],
      [-1.677,2.839,-0.55],
      [-1.099,3.535,-0.55],
      [-1.044,3.569,-0.55],
      [3.872,0.085,-0.55],
      [-1.044,3.569,11.872],
      [-1.099,3.535,11.872],
      [-1.677,2.839,11.867],
      [-1.609,2.783,11.866],
      [3.872,0.085,11.817],
      [-2.116,2.169,11.861],
      [-2.188,2.225,11.862],
      [-4.04,-0.005,11.846],
      [1.319,-3.658,11.788],
    ],
    faces: [
      [3,1,2],
      [4,5,6],
      [4,7,8],
      [1,3,0],
      [7,4,6],
      [8,0,3],
      [3,4,8],
      [6,10,9],
      [9,7,6],
      [11,6,5],
      [6,11,10],
      [12,5,4],
      [5,12,11],
      [7,9,13],
      [13,8,7],
      [14,4,3],
      [4,14,12],
      [2,15,14],
      [14,3,2],
      [17,1,0],
      [1,17,16],
      [16,2,1],
      [2,16,15],
      [8,13,17],
      [17,0,8],
      [15,16,14],
      [10,11,12],
      [13,9,12],
      [17,14,16],
      [10,12,9],
      [14,17,13],
      [13,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.045,3.585],[-4.041,0.009]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.77,3.01,0.72],[3.7,5.42,0.65],[6.98,8.71,0.65],[9.72,11.45,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 11.81,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "spuistraat-71-amsterdam",
  name: "Spuistraat 71 (Amsterdam)",
  description: "Spuistraat 71 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_00257/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005005?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
