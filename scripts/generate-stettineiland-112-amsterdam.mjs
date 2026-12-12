// Stettineiland 112 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249594",
  origin: [120573.64,489804.32],
  groundHeight: 42.561,
  groundSamplePoints: [[-1.907,-5.204],[2.872,2.403]],
  groundNapM: -0.429,
  courts: 0,
  parts: [
  {
    vertices: [
      [5.39,-2.704,-0.55],
      [1.711,-5.782,-0.55],
      [-5.401,2.71,-0.55],
      [-1.716,5.783,-0.55],
      [0.158,3.544,-0.55],
      [-3.659,0.629,-0.55],
      [2.815,0.372,-0.55],
      [-0.866,-2.705,-0.55],
      [0.158,3.544,10.155],
      [0.158,3.544,8.423],
      [-3.659,0.629,7.915],
      [-3.659,0.629,9.969],
      [-0.866,-2.705,13.787],
      [1.711,-5.782,10.173],
      [-1.716,5.783,8.713],
      [-5.401,2.71,8.185],
      [5.39,-2.704,10.175],
      [2.815,0.372,13.786],
    ],
    faces: [
      [5,2,3],
      [1,6,0],
      [6,1,7],
      [4,5,3],
      [6,7,4],
      [5,4,7],
      [10,11,9],
      [8,9,11],
      [10,5,7],
      [10,12,11],
      [12,10,7],
      [13,7,1],
      [7,13,12],
      [3,14,9],
      [9,4,3],
      [2,15,3],
      [14,3,15],
      [13,1,0],
      [0,16,13],
      [9,8,17],
      [6,4,9],
      [9,17,6],
      [10,2,5],
      [2,10,15],
      [6,17,16],
      [16,0,6],
      [11,12,8],
      [17,8,12],
      [9,14,10],
      [15,10,14],
      [12,13,17],
      [16,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.711,-5.786],[5.39,-2.706]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.51,6.74,0.65],[7.75,9.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.61,
    sill: false,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-112-amsterdam",
  name: "Stettineiland 112",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00989/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
