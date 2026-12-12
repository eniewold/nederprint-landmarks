// Nico Jessekade 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161562",
  origin: [128589.36,484867.64],
  groundHeight: 44.877,
  groundSamplePoints: [[-3.441,3.032],[-4.733,1.567],[-2.148,4.497],[-4.228,3.727]],
  groundNapM: 1.887,
  parts: [
  {
    vertices: [
      [0.158,5.07,-0.55],
      [5.004,0.795,-0.55],
      [-0.155,-5.064,-0.55],
      [-5.014,-0.79,-0.55],
      [4.58,0.315,-0.55],
      [-1.72,2.943,-0.55],
      [5.004,0.795,6.149],
      [0.158,5.07,6.208],
      [4.58,0.315,6.154],
      [4.58,0.315,9.132],
      [1.415,-0.014,6.191],
      [1.415,-0.014,9.054],
      [-1.72,2.943,9.005],
      [-1.72,2.943,6.23],
      [-5.014,-0.79,8.895],
      [-0.155,-5.064,8.973],
    ],
    faces: [
      [5,2,3],
      [4,5,0],
      [0,1,4],
      [2,5,4],
      [0,7,6],
      [6,1,0],
      [1,6,4],
      [8,4,6],
      [10,11,8],
      [9,8,11],
      [13,5,3],
      [13,14,12],
      [14,13,3],
      [14,3,2],
      [2,15,14],
      [7,0,5],
      [5,13,7],
      [13,12,10],
      [11,10,12],
      [8,9,15],
      [2,4,8],
      [8,15,2],
      [6,7,10],
      [10,8,6],
      [13,10,7],
      [12,14,11],
      [15,9,11],
      [15,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.157,5.068],[-5.014,-0.791]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.54,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.18,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "nico-jessekade-5-amsterdam",
  name: "Nico Jessekade 5",
  description: "De gevel aan de waterzijde is circa 7,81 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02037/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
