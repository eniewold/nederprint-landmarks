// Prinsengracht 356 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173822",
  origin: [120599.72,486793.63],
  groundHeight: 43.4,
  groundSamplePoints: [[7.041,1.947],[6.963,0.672],[7.12,3.222],[8.09,1.883]],
  groundNapM: 0.41,
  parts: [
  {
    vertices: [
      [-6.843,-0.385,-0.55],
      [4.299,5.41,-0.55],
      [4.351,5.495,-0.55],
      [5.851,4.563,-0.55],
      [5.799,4.481,-0.55],
      [5.538,-0.536,-0.55],
      [-4.143,-5.574,-0.55],
      [-4.143,-5.574,15.914],
      [5.538,-0.536,15.953],
      [-6.843,-0.385,15.917],
      [5.799,4.481,15.964],
      [5.851,4.563,15.964],
      [4.351,5.495,15.962],
      [4.299,5.41,15.962],
    ],
    faces: [
      [1,2,3],
      [0,5,6],
      [5,0,1],
      [1,3,4],
      [5,1,4],
      [7,6,5],
      [5,8,7],
      [7,0,6],
      [0,7,9],
      [3,11,10],
      [10,4,3],
      [2,12,3],
      [11,3,12],
      [12,2,1],
      [1,13,12],
      [4,10,8],
      [8,5,4],
      [0,9,1],
      [13,1,9],
      [11,12,13],
      [7,8,9],
      [13,9,8],
      [10,11,13],
      [10,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.538,-0.521],[5.85,4.579]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.55,0.58],[7.45,9.46,0.58],[10.36,12.37,0.58],[13.27,15.27,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.91,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-356-amsterdam",
  name: "Prinsengracht 356",
  description: "De gevel aan de waterzijde is circa 5,11 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02360/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
