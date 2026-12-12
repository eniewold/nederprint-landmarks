// Zwanebloemlaan 184 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012093055",
  origin: [128243.17,485209.48],
  groundHeight: 44.144,
  groundSamplePoints: [[4.853,5.53],[5.699,4.787],[4.007,6.273],[5.546,6.319]],
  groundNapM: 1.154,
  parts: [
  {
    vertices: [
      [-2.267,-6.0,-0.55],
      [-5.651,-3.029,-0.55],
      [2.271,5.997,-0.55],
      [5.655,3.026,-0.55],
      [-0.57,-4.066,-0.55],
      [-4.042,-1.194,-0.55],
      [5.655,3.026,12.635],
      [2.271,5.997,12.617],
      [-4.042,-1.194,11.073],
      [-5.651,-3.029,11.068],
      [-4.042,-1.194,12.473],
      [-3.045,-1.788,12.481],
      [-3.045,-1.788,11.071],
      [-0.57,-4.066,11.064],
      [-0.57,-4.066,12.493],
      [-2.267,-6.0,11.059],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [4,5,2],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [9,5,1],
      [5,9,8],
      [8,2,5],
      [8,10,7],
      [2,8,7],
      [11,12,13],
      [13,14,11],
      [3,6,13],
      [13,4,3],
      [14,13,6],
      [15,1,0],
      [1,15,9],
      [10,8,12],
      [12,11,10],
      [4,13,15],
      [15,0,4],
      [6,7,11],
      [11,14,6],
      [10,11,7],
      [8,9,12],
      [13,12,15],
      [15,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.655,3.03],[2.27,6.001]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.96,0.72],[4.15,6.07,0.65],[7.08,9.01,0.65],[10.02,11.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.58,
    sill: false,
    ledge: 3.48,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-184-amsterdam",
  name: "Zwanebloemlaan 184",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00910/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
