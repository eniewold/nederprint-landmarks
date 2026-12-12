// Mauritsstraat 22–40 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012129661",
  origin: [122263.3,485780.14],
  groundHeight: 43.493,
  groundSamplePoints: [[-6.338,4.066],[-7.846,3.599],[-4.83,4.534],[-6.649,5.069]],
  groundNapM: 0.503,
  parts: [
  {
    vertices: [
      [-2.924,3.707,-0.55],
      [-3.06,4.175,-0.55],
      [0.186,5.171,-0.55],
      [0.328,4.704,-0.55],
      [6.352,6.562,-0.55],
      [8.979,-1.944,-0.55],
      [-6.327,-6.672,-0.55],
      [-8.956,1.837,-0.55],
      [0.328,4.704,15.66],
      [0.186,5.171,15.663],
      [6.352,6.562,15.658],
      [-3.06,4.175,15.664],
      [-2.924,3.707,15.661],
      [-8.956,1.837,15.664],
      [-6.327,-6.672,15.611],
      [8.979,-1.944,15.605],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [6,3,5],
      [6,0,3],
      [2,9,8],
      [8,3,2],
      [3,8,10],
      [10,4,3],
      [12,1,0],
      [1,12,11],
      [1,11,9],
      [9,2,1],
      [7,13,12],
      [12,0,7],
      [14,7,6],
      [7,14,13],
      [15,6,5],
      [6,15,14],
      [4,10,15],
      [15,5,4],
      [13,14,12],
      [9,11,8],
      [15,10,8],
      [12,14,8],
      [12,8,11],
      [15,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.31,6.574],[-8.916,1.854]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.96,0.72],[4.15,6.1,0.65],[7.11,9.06,0.65],[10.07,12.02,0.65],[13.03,14.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.62,
    sill: false,
    ledge: 3.48,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritsstraat-2240-amsterdam",
  name: "Mauritsstraat 22–40",
  description: "De gevel aan de waterzijde is circa 15,94 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-20_12-01-53_00698/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
