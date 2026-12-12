// Admiralengracht 195 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097319",
  origin: [118847.73,487038.52],
  groundHeight: 43.33,
  groundSamplePoints: [[5.855,1.053],[5.539,2.8],[6.17,-0.693],[6.888,1.24]],
  groundNapM: 0.34,
  parts: [
  {
    vertices: [
      [5.158,-2.687,-0.55],
      [-3.896,-4.31,-0.55],
      [-5.15,2.677,-0.55],
      [3.895,4.301,-0.55],
      [-0.538,3.504,-0.55],
      [-2.36,-4.035,-0.55],
      [3.895,4.301,15.163],
      [-0.538,3.504,12.649],
      [-0.538,3.504,15.102],
      [-0.64,-0.331,12.6],
      [-0.64,-0.331,15.107],
      [-1.511,-0.427,12.589],
      [-1.511,-0.427,15.095],
      [5.158,-2.687,15.193],
      [-5.15,2.677,12.59],
      [-3.896,-4.31,12.515],
      [-2.36,-4.035,12.535],
      [-2.36,-4.035,15.089],
      [-2.542,-3.122,15.085],
      [-2.542,-3.122,12.544],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [7,8,6],
      [3,4,7],
      [7,6,3],
      [10,7,9],
      [7,10,8],
      [11,12,9],
      [10,9,12],
      [3,6,0],
      [13,0,6],
      [15,2,1],
      [2,15,14],
      [15,1,5],
      [5,16,15],
      [16,5,0],
      [16,13,17],
      [13,16,0],
      [2,14,4],
      [7,4,14],
      [17,19,16],
      [19,17,18],
      [18,11,19],
      [11,18,12],
      [15,16,19],
      [7,14,11],
      [11,9,7],
      [15,19,14],
      [11,14,19],
      [6,8,10],
      [17,13,10],
      [12,18,10],
      [6,10,13],
      [17,10,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.157,-2.68],[3.895,4.307]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.9,0.65],[6.91,8.76,0.65],[9.77,11.62,0.65],[12.63,14.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.12,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-195-amsterdam",
  name: "Admiralengracht 195",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00148/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
