// Admiralengracht 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012117409",
  origin: [118988.72,486532.6],
  groundHeight: 43.677,
  groundSamplePoints: [[-6.422,-0.638],[-6.57,0.855],[-6.274,-2.13],[-7.467,-0.741]],
  groundNapM: 0.687,
  parts: [
  {
    vertices: [
      [-5.373,2.472,-0.55],
      [4.778,3.477,-0.55],
      [5.369,-2.495,-0.55],
      [-4.782,-3.498,-0.55],
      [4.778,3.477,12.207],
      [-5.373,2.472,12.399],
      [5.369,-2.495,12.236],
      [-4.782,-3.498,12.427],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.374,2.48],[-4.783,-3.49]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.91,0.72],[4.1,5.96,0.65],[6.97,8.84,0.65],[9.85,11.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.36,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-22-amsterdam",
  name: "Admiralengracht 22",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01139/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
