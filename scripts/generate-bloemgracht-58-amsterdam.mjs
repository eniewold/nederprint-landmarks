// Bloemgracht 58 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173056",
  origin: [120578.22,487590.64],
  groundHeight: 43.496,
  groundSamplePoints: [[2.366,-6.657],[1.461,-6.972],[3.272,-6.341],[2.712,-7.648]],
  groundNapM: 0.506,
  parts: [
  {
    vertices: [
      [3.736,-4.762,-0.55],
      [0.114,-6.023,-0.55],
      [-3.735,4.72,-0.55],
      [-0.124,6.013,-0.55],
      [1.081,2.649,-0.55],
      [-2.554,1.427,-0.55],
      [-2.554,1.427,9.83],
      [-2.554,1.427,9.308],
      [1.081,2.649,9.205],
      [1.081,2.649,9.602],
      [-0.124,6.013,9.595],
      [-3.735,4.72,9.823],
      [0.114,-6.023,9.383],
      [3.736,-4.762,9.28],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [9,7,8],
      [7,9,6],
      [3,10,8],
      [8,4,3],
      [9,8,10],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,10],
      [10,3,2],
      [7,5,1],
      [1,12,7],
      [13,1,0],
      [1,13,12],
      [4,8,0],
      [13,0,8],
      [6,9,10],
      [10,11,6],
      [7,12,8],
      [13,8,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.111,-6.013],[3.733,-4.751]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.87,0.72],[4.06,5.84,0.65],[6.85,8.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.26,
    sill: false,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-58-amsterdam",
  name: "Bloemgracht 58",
  description: "De gevel aan de waterzijde is circa 3,84 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00840/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
