// Lauriergracht 115 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174202",
  origin: [120323.64,487076.86],
  groundHeight: 43.154,
  groundSamplePoints: [[-3.18,7.746],[-1.85,8.304],[-4.511,7.189],[-3.586,8.715]],
  groundNapM: 0.164,
  parts: [
  {
    vertices: [
      [-5.317,5.375,-0.55],
      [0.004,7.605,-0.55],
      [5.319,-5.401,-0.55],
      [-0.004,-7.632,-0.55],
      [-1.821,-3.185,-0.55],
      [3.52,-1.002,-0.55],
      [4.783,-4.092,-0.55],
      [-0.58,-6.222,-0.55],
      [-5.317,5.375,15.848],
      [-1.821,-3.185,16.229],
      [-1.821,-3.185,16.498],
      [3.52,-1.002,16.234],
      [3.52,-1.002,16.495],
      [0.004,7.605,15.841],
      [-0.58,-6.222,15.876],
      [-0.004,-7.632,12.655],
      [5.319,-5.401,12.885],
      [4.783,-4.092,15.875],
    ],
    faces: [
      [5,0,1],
      [6,2,3],
      [0,5,4],
      [7,6,3],
      [4,5,7],
      [6,7,5],
      [8,0,4],
      [9,10,8],
      [8,4,9],
      [10,9,11],
      [11,12,10],
      [0,8,13],
      [13,1,0],
      [1,13,5],
      [11,5,13],
      [12,11,13],
      [15,7,3],
      [7,15,14],
      [15,3,2],
      [2,16,15],
      [6,17,16],
      [16,2,6],
      [14,4,7],
      [4,14,9],
      [5,11,17],
      [17,6,5],
      [8,10,12],
      [12,13,8],
      [17,14,15],
      [15,16,17],
      [9,14,11],
      [17,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.002,7.616],[-5.319,5.386]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.35,0.72],[5.15,7.8,0.58],[8.7,11.36,0.58],[12.26,14.92,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.84,
    sill: true,
    ledge: 4.87,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-115-amsterdam",
  name: "Lauriergracht 115",
  description: "De gevel aan de waterzijde is circa 5,77 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01739/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
