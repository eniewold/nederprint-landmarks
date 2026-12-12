// Admiralengracht 12 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012089759",
  origin: [118992.5,486502.82],
  groundHeight: 44.144,
  groundSamplePoints: [[-7.249,-0.713],[-7.101,-2.205],[-7.397,0.78],[-8.294,-0.816]],
  groundNapM: 1.154,
  parts: [
  {
    vertices: [
      [-5.61,-3.574,-0.55],
      [-6.2,2.397,-0.55],
      [5.606,3.565,-0.55],
      [6.197,-2.406,-0.55],
      [-5.61,-3.574,12.872],
      [6.197,-2.406,12.674],
      [5.606,3.565,12.677],
      [-6.2,2.397,12.875],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,0,3],
      [0,5,4],
      [2,6,5],
      [5,3,2],
      [1,7,6],
      [6,2,1],
      [4,1,0],
      [1,4,7],
      [5,6,7],
      [7,4,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.201,2.406],[-5.61,-3.565]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,6.2,0.65],[7.21,9.19,0.65],[10.2,12.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.83,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-12-amsterdam",
  name: "Admiralengracht 12",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01133/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
