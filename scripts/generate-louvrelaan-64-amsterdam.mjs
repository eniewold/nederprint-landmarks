// Louvrelaan 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012089915",
  origin: [117094.48,486855.8],
  groundHeight: 42.328,
  groundSamplePoints: [[-0.087,6.282],[-1.454,6.266],[1.28,6.298],[-0.1,7.332]],
  groundNapM: -0.662,
  parts: [
  {
    vertices: [
      [2.664,4.949,-0.55],
      [2.797,-4.918,-0.55],
      [-2.672,-4.981,-0.55],
      [-2.805,4.886,-0.55],
      [2.797,-4.918,8.309],
      [2.664,4.949,8.348],
      [-2.672,-4.981,8.29],
      [-2.805,4.886,8.329],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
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
    line: [[2.663,4.964],[-2.806,4.9]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.55,0.72],[3.74,5.19,0.65],[6.2,7.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.29,
    sill: false,
    ledge: 3.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-64-amsterdam",
  name: "Louvrelaan 64",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00800/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
