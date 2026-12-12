// Mezquitalaan 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012148757",
  origin: [117262.35,487028.96],
  groundHeight: 42.303,
  groundSamplePoints: [[-0.14,4.75],[-3.064,4.419],[2.783,5.081],[-0.259,5.794]],
  groundNapM: -0.687,
  parts: [
  {
    vertices: [
      [5.056,-3.006,-0.55],
      [-5.056,-4.162,-0.55],
      [-5.835,2.758,-0.55],
      [-3.06,3.072,-0.55],
      [-3.074,3.201,-0.55],
      [-1.386,3.392,-0.55],
      [-1.371,3.265,-0.55],
      [5.858,4.083,-0.55],
      [-5.603,0.703,-0.55],
      [5.647,2.212,-0.55],
      [-1.371,3.265,8.361],
      [-1.386,3.392,8.36],
      [5.858,4.083,8.37],
      [-3.074,3.201,8.358],
      [-3.06,3.072,8.358],
      [-5.835,2.758,8.355],
      [-5.603,0.703,8.368],
      [-5.603,0.703,11.456],
      [-5.056,-4.162,11.486],
      [5.056,-3.006,11.42],
      [5.647,2.212,8.381],
      [5.647,2.212,11.381],
    ],
    faces: [
      [6,1,8],
      [8,2,3],
      [6,4,5],
      [6,7,9],
      [1,6,0],
      [4,6,3],
      [0,6,9],
      [3,6,8],
      [5,11,6],
      [10,6,11],
      [6,10,7],
      [12,7,10],
      [3,13,4],
      [13,3,14],
      [4,13,5],
      [11,5,13],
      [2,15,3],
      [14,3,15],
      [15,2,8],
      [8,16,15],
      [16,8,1],
      [16,18,17],
      [18,16,1],
      [20,21,19],
      [0,9,20],
      [20,19,0],
      [7,12,9],
      [20,9,12],
      [16,17,21],
      [21,20,16],
      [19,1,0],
      [1,19,18],
      [14,15,16],
      [11,13,10],
      [20,12,10],
      [14,16,10],
      [14,10,13],
      [20,10,16],
      [21,17,19],
      [18,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.858,4.071],[-5.835,2.747]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.56,0.72],[3.75,5.21,0.65],[6.22,7.68,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.32,
    sill: false,
    ledge: 3.08,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-1-amsterdam",
  name: "Mezquitalaan 1",
  description: "De gevel aan de waterzijde is circa 11,77 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00869/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
