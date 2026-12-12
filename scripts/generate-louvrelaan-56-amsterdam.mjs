// Louvrelaan 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069271",
  origin: [117072.56,486855.55],
  groundHeight: 42.347,
  groundSamplePoints: [[-0.082,6.277],[-1.469,6.261],[1.305,6.293],[-0.094,7.327]],
  groundNapM: -0.643,
  parts: [
  {
    vertices: [
      [2.709,4.944,-0.55],
      [2.843,-4.918,-0.55],
      [-2.707,-4.983,-0.55],
      [-2.841,4.881,-0.55],
      [2.843,-4.918,8.342],
      [2.709,4.944,8.331],
      [-2.707,-4.983,8.396],
      [-2.841,4.881,8.385],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [4,2,1],
      [2,4,6],
      [3,7,5],
      [5,0,3],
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
    line: [[2.708,4.959],[-2.841,4.895]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.55,0.72],[3.74,5.2,0.65],[6.21,7.66,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.3,
    sill: false,
    ledge: 3.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-56-amsterdam",
  name: "Louvrelaan 56",
  description: "De gevel aan de waterzijde is circa 5,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00796/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
