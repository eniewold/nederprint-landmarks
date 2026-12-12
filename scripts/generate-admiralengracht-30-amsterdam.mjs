// Admiralengracht 30 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132915",
  origin: [118986.36,486556.48],
  groundHeight: 43.636,
  groundSamplePoints: [[-6.424,-0.634],[-6.276,-2.127],[-6.572,0.858],[-7.469,-0.738]],
  groundNapM: 0.646,
  parts: [
  {
    vertices: [
      [-5.376,2.476,-0.55],
      [4.776,3.481,-0.55],
      [5.367,-2.49,-0.55],
      [-4.784,-3.496,-0.55],
      [4.776,3.481,12.297],
      [-5.376,2.476,12.476],
      [5.367,-2.49,12.323],
      [-4.784,-3.496,12.503],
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
    line: [[-5.376,2.484],[-4.785,-3.487]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.93,0.72],[4.12,6.0,0.65],[7.01,8.9,0.65],[9.91,11.8,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.44,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-30-amsterdam",
  name: "Admiralengracht 30",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01143/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
