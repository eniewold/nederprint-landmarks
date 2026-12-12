// Lauriergracht 39 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169893",
  origin: [120530.49,487167.2],
  groundHeight: 43.531,
  groundSamplePoints: [[-1.939,4.477],[-5.308,3.045],[1.431,5.909],[-2.349,5.443]],
  groundNapM: 0.541,
  parts: [
  {
    vertices: [
      [5.329,6.084,-0.55],
      [8.058,-0.441,-0.55],
      [-5.206,-6.067,-0.55],
      [-8.149,0.358,-0.55],
      [5.263,6.046,-0.55],
      [5.263,6.046,14.716],
      [-8.149,0.358,14.98],
      [5.329,6.084,14.715],
      [-5.206,-6.067,14.783],
      [8.058,-0.441,14.522],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,4,0],
      [3,6,5],
      [5,4,3],
      [4,5,7],
      [7,0,4],
      [9,2,1],
      [2,9,8],
      [8,3,2],
      [3,8,6],
      [0,7,9],
      [9,1,0],
      [6,8,5],
      [9,7,5],
      [9,5,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.328,6.098],[-8.149,0.371]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.78,0.72],[3.97,5.74,0.65],[6.75,8.51,0.65],[9.52,11.29,0.65],[12.3,14.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.71,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-39-amsterdam",
  name: "Lauriergracht 39",
  description: "De gevel aan de waterzijde is circa 14,64 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01638/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
