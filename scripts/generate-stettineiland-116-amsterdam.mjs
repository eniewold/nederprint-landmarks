// Stettineiland 116 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249592",
  origin: [120580.99,489810.48],
  groundHeight: 43.045,
  groundSamplePoints: [[-2.87,-2.41],[2.874,2.409]],
  groundNapM: 0.055,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.72,5.795,-0.55],
      [5.398,-2.702,-0.55],
      [1.718,-5.783,-0.55],
      [-5.389,2.704,-0.55],
      [-3.643,0.62,-0.55],
      [-0.006,3.749,-0.55],
      [2.813,0.384,-0.55],
      [-0.847,-2.719,-0.55],
      [1.718,-5.783,9.673],
      [5.398,-2.702,9.706],
      [2.813,0.384,13.353],
      [-1.72,5.795,7.917],
      [-5.389,2.704,7.947],
      [-0.006,3.749,7.527],
      [-3.643,0.62,7.549],
      [-3.643,0.62,9.452],
      [-0.847,-2.719,13.292],
      [-0.006,3.749,9.483],
    ],
    faces: [
      [7,6,1],
      [1,2,7],
      [5,3,0],
      [4,6,7],
      [6,4,5],
      [3,5,4],
      [8,2,1],
      [1,9,8],
      [6,10,9],
      [9,1,6],
      [3,12,11],
      [11,0,3],
      [0,11,13],
      [13,5,0],
      [14,3,4],
      [3,14,12],
      [14,4,7],
      [14,16,15],
      [16,14,7],
      [8,7,2],
      [7,8,16],
      [14,15,13],
      [17,13,15],
      [13,17,10],
      [6,5,13],
      [13,10,6],
      [9,10,16],
      [16,8,9],
      [11,12,13],
      [14,13,12],
      [15,16,10],
      [10,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.719,-5.786],[5.398,-2.706]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.16,0.72],[4.35,6.41,0.65],[7.42,9.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.12,
    sill: false,
    ledge: 3.68,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-116-amsterdam",
  name: "Stettineiland 116",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00991/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
