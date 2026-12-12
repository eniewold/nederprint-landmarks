// Admiralengracht 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012082644",
  origin: [118992.85,486490.8],
  groundHeight: 44.451,
  groundSamplePoints: [[-6.418,-0.634],[-6.27,-2.127],[-6.565,0.859],[-7.462,-0.737]],
  groundNapM: 1.461,
  parts: [
  {
    vertices: [
      [-5.369,2.476,-0.55],
      [4.782,3.48,-0.55],
      [5.372,-2.49,-0.55],
      [-4.779,-3.495,-0.55],
      [4.782,3.48,13.188],
      [-5.369,2.476,13.359],
      [5.372,-2.49,13.179],
      [-4.779,-3.495,13.35],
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
    line: [[-5.369,2.484],[-4.779,-3.487]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.42,0.72],[4.39,6.49,0.65],[7.67,9.77,0.65],[10.84,12.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.31,
    sill: false,
    ledge: 3.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-8-amsterdam",
  name: "Admiralengracht 8",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01130/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
