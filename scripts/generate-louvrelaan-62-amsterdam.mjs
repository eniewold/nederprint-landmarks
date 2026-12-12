// Louvrelaan 62 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069780",
  origin: [117089.01,486855.74],
  groundHeight: 42.329,
  groundSamplePoints: [[-0.086,6.278],[-1.453,6.263],[1.281,6.294],[-0.098,7.328]],
  groundNapM: -0.661,
  parts: [
  {
    vertices: [
      [2.665,4.946,-0.55],
      [2.798,-4.921,-0.55],
      [-2.671,-4.983,-0.55],
      [-2.805,4.882,-0.55],
      [2.798,-4.921,8.285],
      [2.665,4.946,8.334],
      [-2.671,-4.983,8.277],
      [-2.805,4.882,8.326],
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
    line: [[2.664,4.96],[-2.805,4.897]],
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
  slug: "louvrelaan-62-amsterdam",
  name: "Louvrelaan 62",
  description: "De gevel aan de waterzijde is circa 5,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00799/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
