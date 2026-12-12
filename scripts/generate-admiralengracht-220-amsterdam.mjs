// Admiralengracht 220 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012141423",
  origin: [118859.38,487370.14],
  groundHeight: 43.525,
  groundSamplePoints: [[-6.666,-1.199],[-6.389,-2.74],[-6.943,0.341],[-7.699,-1.385]],
  groundNapM: 0.535,
  parts: [
  {
    vertices: [
      [5.896,-2.128,-0.55],
      [-4.783,-4.048,-0.55],
      [-5.891,2.112,-0.55],
      [4.788,4.034,-0.55],
      [1.113,3.372,-0.55],
      [2.897,-2.667,-0.55],
      [0.238,-3.145,-0.55],
      [-2.09,-3.563,-0.55],
      [-3.194,2.598,-0.55],
      [-0.883,3.014,-0.55],
      [4.788,4.034,12.289],
      [1.113,3.372,12.306],
      [1.113,3.372,14.636],
      [-0.883,3.014,14.713],
      [5.896,-2.128,12.281],
      [-5.891,2.112,14.174],
      [-4.783,-4.048,14.188],
      [2.897,-2.667,12.295],
      [-3.194,2.598,17.352],
      [-2.09,-3.563,17.362],
      [2.897,-2.667,14.602],
      [0.238,-3.145,14.705],
    ],
    faces: [
      [7,1,2],
      [3,5,4],
      [5,3,0],
      [9,6,7],
      [7,2,8],
      [6,4,5],
      [4,6,9],
      [9,7,8],
      [4,11,10],
      [10,3,4],
      [9,13,11],
      [11,4,9],
      [12,11,13],
      [3,10,14],
      [14,0,3],
      [15,2,1],
      [1,16,15],
      [14,5,0],
      [5,14,17],
      [2,15,8],
      [18,8,15],
      [16,1,7],
      [7,19,16],
      [8,18,13],
      [13,9,8],
      [11,12,20],
      [20,17,11],
      [17,6,5],
      [17,20,21],
      [6,17,21],
      [21,7,6],
      [7,21,19],
      [19,18,15],
      [15,16,19],
      [14,10,17],
      [11,17,10],
      [20,12,21],
      [13,21,12],
      [13,18,21],
      [19,21,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.891,2.12],[-4.783,-4.041]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.75,0.65],[6.76,8.54,0.65],[9.55,11.33,0.65],[12.34,14.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.75,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-220-amsterdam",
  name: "Admiralengracht 220",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00227/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
