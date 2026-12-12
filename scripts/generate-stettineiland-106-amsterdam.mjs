// Stettineiland 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249597",
  origin: [120562.59,489795.08],
  groundHeight: 42.611,
  groundSamplePoints: [[5.354,-6.386],[4.435,-7.156],[6.274,-5.615]],
  groundNapM: -0.379,
  parts: [
  {
    vertices: [
      [5.652,-3.003,-0.55],
      [1.974,-6.084,-0.55],
      [-5.647,3.018,-0.55],
      [-1.966,6.095,-0.55],
      [-0.524,4.373,-0.55],
      [-3.964,1.008,-0.55],
      [2.817,0.383,-0.55],
      [-0.862,-2.697,-0.55],
      [-1.966,6.095,8.791],
      [-5.647,3.018,8.111],
      [-0.524,4.373,8.465],
      [2.817,0.383,14.967],
      [-0.524,4.373,10.345],
      [1.974,-6.084,10.948],
      [5.652,-3.003,10.961],
      [-0.862,-2.697,14.954],
      [-1.247,3.296,8.236],
      [-1.247,3.296,10.664],
      [-3.964,1.008,7.731],
      [-3.964,1.008,10.664],
    ],
    faces: [
      [7,0,1],
      [6,7,5],
      [4,2,3],
      [5,4,6],
      [0,7,6],
      [2,4,5],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [10,12,11],
      [6,4,10],
      [10,11,6],
      [13,1,0],
      [0,14,13],
      [13,7,1],
      [7,13,15],
      [12,10,16],
      [16,17,12],
      [6,11,14],
      [14,0,6],
      [18,2,5],
      [2,18,9],
      [18,19,16],
      [17,16,19],
      [18,5,7],
      [18,15,19],
      [15,18,7],
      [15,13,14],
      [14,11,15],
      [8,9,16],
      [16,10,8],
      [18,16,9],
      [11,12,17],
      [19,15,17],
      [11,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.974,-6.086],[5.653,-3.005]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.48,0.65],[6.49,8.11,0.65],[9.12,10.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.39,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-106-amsterdam",
  name: "Stettineiland 106",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00988/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
