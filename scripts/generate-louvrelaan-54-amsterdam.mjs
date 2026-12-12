// Louvrelaan 54 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100671",
  origin: [117067.01,486855.48],
  groundHeight: 42.307,
  groundSamplePoints: [[-0.081,6.283],[1.306,6.299],[-1.468,6.267],[-0.093,7.333]],
  groundNapM: -0.683,
  parts: [
  {
    vertices: [
      [2.709,4.951,-0.55],
      [2.843,-4.913,-0.55],
      [-2.705,-4.976,-0.55],
      [-2.839,4.886,-0.55],
      [2.843,-4.913,8.443],
      [2.709,4.951,8.412],
      [-2.705,-4.976,8.482],
      [-2.839,4.886,8.451],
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
    line: [[2.709,4.965],[-2.839,4.901]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.58,0.72],[3.77,5.25,0.65],[6.26,7.74,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.38,
    sill: false,
    ledge: 3.1,
  },
];

await canalBuilding(survey, facades, {
  slug: "louvrelaan-54-amsterdam",
  name: "Louvrelaan 54",
  description: "De gevel aan de waterzijde is circa 5,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00795/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
