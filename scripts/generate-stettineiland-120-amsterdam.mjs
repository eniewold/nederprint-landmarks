// Stettineiland 120 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249590",
  origin: [120588.24,489816.78],
  groundHeight: 42.552,
  groundSamplePoints: [[5.21,-6.285],[2.88,2.392]],
  groundNapM: -0.438,
  courts: 0,
  parts: [
  {
    vertices: [
      [5.559,-2.907,-0.55],
      [1.833,-5.932,-0.55],
      [-5.553,2.888,-0.55],
      [-1.871,5.964,-0.55],
      [-0.243,4.02,-0.55],
      [-4.043,1.084,-0.55],
      [2.935,0.227,-0.55],
      [-0.755,-2.84,-0.55],
      [-0.243,4.02,10.604],
      [-0.243,4.02,8.021],
      [-4.043,1.084,8.138],
      [-4.043,1.084,10.449],
      [-0.755,-2.84,15.011],
      [-5.553,2.888,8.335],
      [1.833,-5.932,11.367],
      [-1.871,5.964,8.234],
      [5.559,-2.907,11.319],
      [2.935,0.227,15.013],
    ],
    faces: [
      [7,4,6],
      [6,0,1],
      [3,5,2],
      [5,3,4],
      [6,1,7],
      [4,7,5],
      [10,11,9],
      [8,9,11],
      [10,5,7],
      [10,12,11],
      [12,10,7],
      [10,2,5],
      [2,10,13],
      [14,7,1],
      [7,14,12],
      [2,13,15],
      [15,3,2],
      [16,1,0],
      [1,16,14],
      [6,17,16],
      [16,0,6],
      [3,15,9],
      [9,4,3],
      [9,8,17],
      [6,4,9],
      [9,17,6],
      [14,16,17],
      [17,12,14],
      [13,10,15],
      [9,15,10],
      [11,12,8],
      [17,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.834,-5.934],[5.56,-2.909]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.71,0.72],[4.9,7.51,0.65],[8.52,11.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.77,
    sill: false,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-120-amsterdam",
  name: "Stettineiland 120",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00989/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
