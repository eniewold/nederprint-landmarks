// Lamonggracht 11 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012092249",
  origin: [123701.99,487970.97],
  groundHeight: 43.454,
  groundSamplePoints: [[-6.091,1.77],[-5.779,2.844],[-6.403,0.696],[-7.099,2.063]],
  groundNapM: 0.464,
  parts: [
  {
    vertices: [
      [4.162,-3.559,-0.55],
      [-5.416,-0.769,-0.55],
      [-4.17,3.527,-0.55],
      [5.412,0.746,-0.55],
      [-0.637,-2.161,-0.55],
      [1.021,2.021,-0.55],
      [1.021,2.021,15.214],
      [1.021,2.021,12.48],
      [-0.638,-1.972,12.332],
      [-0.638,-1.972,15.211],
      [-5.416,-0.769,12.46],
      [-0.637,-2.161,12.324],
      [-0.637,-2.161,15.209],
      [4.162,-3.559,15.096],
      [5.412,0.746,15.11],
      [-4.17,3.527,12.627],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [9,7,8],
      [7,9,6],
      [11,1,4],
      [1,11,10],
      [12,8,11],
      [8,12,9],
      [3,14,13],
      [13,0,3],
      [10,2,1],
      [2,10,15],
      [7,6,14],
      [3,5,7],
      [7,14,3],
      [11,4,0],
      [11,13,12],
      [13,11,0],
      [2,15,7],
      [7,5,2],
      [6,9,13],
      [13,14,6],
      [12,13,9],
      [10,11,8],
      [7,15,8],
      [10,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.171,3.542],[-5.418,-0.754]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.93,0.72],[4.12,6.01,0.65],[7.02,8.91,0.65],[9.92,11.81,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.45,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "lamonggracht-11-amsterdam",
  name: "Lamonggracht 11",
  description: "De gevel aan de waterzijde is circa 4,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02715/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
