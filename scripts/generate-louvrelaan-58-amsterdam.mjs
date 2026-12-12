// Louvrelaan 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012084115",
  origin: [117078.07,486855.61],
  groundHeight: 42.352,
  groundSamplePoints: [[-0.083,6.281],[-1.451,6.265],[1.284,6.297],[-0.096,7.331]],
  groundNapM: -0.638,
  parts: [
  {
    vertices: [
      [2.668,4.949,-0.55],
      [2.802,-4.916,-0.55],
      [-2.667,-4.978,-0.55],
      [-2.801,4.884,-0.55],
      [2.802,-4.916,8.404],
      [2.668,4.949,8.39],
      [-2.667,-4.978,8.396],
      [-2.801,4.884,8.383],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.667,4.963],[-2.802,4.899]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.57,0.72],[3.76,5.23,0.65],[6.24,7.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.35,
    sill: false,
    ledge: 3.09,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-58-amsterdam",
  name: "Louvrelaan 58",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00797/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
