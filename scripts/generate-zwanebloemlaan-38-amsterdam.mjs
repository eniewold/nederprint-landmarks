// Zwanebloemlaan 38 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012127395",
  origin: [128002.01,485421.95],
  groundHeight: 43.913,
  groundSamplePoints: [[4.518,5.141],[5.529,4.252],[3.506,6.03],[5.211,5.93]],
  groundNapM: 0.923,
  parts: [
  {
    vertices: [
      [5.651,2.345,-0.55],
      [-1.61,-5.914,-0.55],
      [-5.572,-2.436,-0.55],
      [-5.47,-2.326,-0.55],
      [-5.556,-2.255,-0.55],
      [1.501,5.784,-0.55],
      [1.785,5.539,-0.55],
      [1.888,5.651,-0.55],
      [-1.61,-5.914,8.46],
      [5.651,2.345,8.673],
      [1.888,5.651,8.817],
      [1.785,5.539,8.815],
      [-5.47,-2.326,8.615],
      [-5.572,-2.436,8.612],
      [1.501,5.784,8.825],
      [-5.556,-2.255,8.618],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [6,7,0],
      [6,1,3],
      [3,5,6],
      [1,6,0],
      [0,9,8],
      [8,1,0],
      [7,10,9],
      [9,0,7],
      [11,7,6],
      [7,11,10],
      [13,3,2],
      [3,13,12],
      [8,2,1],
      [2,8,13],
      [15,5,4],
      [5,15,14],
      [12,4,3],
      [4,12,15],
      [5,14,11],
      [11,6,5],
      [9,10,11],
      [13,8,12],
      [14,15,12],
      [12,8,11],
      [11,14,12],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.65,2.349],[1.603,5.905]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.44,0.65],[6.45,8.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.66,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-38-amsterdam",
  name: "Zwanebloemlaan 38",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00846/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
