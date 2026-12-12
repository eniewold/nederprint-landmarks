// Admiralengracht 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012130317",
  origin: [118985.76,486562.45],
  groundHeight: 43.626,
  groundSamplePoints: [[-6.414,-0.633],[-6.267,-2.126],[-6.562,0.859],[-7.459,-0.736]],
  groundNapM: 0.636,
  parts: [
  {
    vertices: [
      [-5.366,2.476,-0.55],
      [4.785,3.481,-0.55],
      [5.376,-2.489,-0.55],
      [-4.776,-3.494,-0.55],
      [4.785,3.481,12.327],
      [-5.366,2.476,12.504],
      [5.376,-2.489,12.302],
      [-4.776,-3.494,12.479],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.366,2.485],[-4.776,-3.486]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.21,0.72],[5.4,8.24,0.65],[9.25,12.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.44,
    sill: false,
    ledge: 4.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-32-amsterdam",
  name: "Admiralengracht 32",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01145/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
