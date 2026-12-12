// Marnixstraat 29–55 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172798",
  origin: [120608.17,488436.79],
  groundHeight: 43.108,
  groundSamplePoints: [[6.563,-2.589],[5.272,-5.863],[7.855,0.685],[7.54,-2.974]],
  groundNapM: 0.118,
  parts: [
  {
    vertices: [
      [-2.723,8.64,-0.55],
      [7.892,4.459,-0.55],
      [2.724,-8.638,-0.55],
      [-7.884,-4.459,-0.55],
      [-1.132,8.014,-0.55],
      [-6.606,-4.962,-0.55],
      [-1.132,8.014,16.392],
      [-1.132,8.014,13.55],
      [-6.606,-4.962,13.578],
      [-6.606,-4.962,16.394],
      [2.724,-8.638,16.255],
      [-2.723,8.64,13.602],
      [-7.884,-4.459,13.62],
      [7.892,4.459,16.258],
    ],
    faces: [
      [2,4,1],
      [4,2,5],
      [5,3,0],
      [4,5,0],
      [6,7,8],
      [8,9,6],
      [8,5,2],
      [8,10,9],
      [10,8,2],
      [11,0,3],
      [3,12,11],
      [8,3,5],
      [3,8,12],
      [1,13,10],
      [10,2,1],
      [7,6,13],
      [1,4,7],
      [7,13,1],
      [0,11,7],
      [7,4,0],
      [9,10,6],
      [13,6,10],
      [12,8,11],
      [7,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.724,-8.642],[7.891,4.455]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.08,0.72],[4.27,6.34,0.65],[7.35,9.42,0.65],[10.43,12.5,0.65],[13.51,15.58,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.22,
    sill: false,
    ledge: 3.6,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-2955-amsterdam",
  name: "Marnixstraat 29–55",
  description: "De gevel aan de waterzijde is circa 14,08 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02655/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
