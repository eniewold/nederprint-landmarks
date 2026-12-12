// Blauwburgwal 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180427",
  origin: [121188.32,487731.92],
  groundHeight: 44.049,
  groundSamplePoints: [[2.39,3.5],[1.611,4.044],[3.169,2.957],[2.991,4.361]],
  groundNapM: 1.059,
  parts: [
  {
    vertices: [
      [0.15,3.425,-0.55],
      [3.177,1.291,-0.55],
      [-0.044,-3.49,-0.55],
      [-3.193,-1.367,-0.55],
      [0.062,3.465,-0.55],
      [-1.633,-2.419,-0.55],
      [1.531,2.452,-0.55],
      [-3.193,-1.367,12.498],
      [-1.633,-2.419,15.517],
      [0.15,3.425,12.648],
      [0.062,3.465,12.494],
      [3.177,1.291,12.126],
      [1.531,2.452,15.357],
      [-0.044,-3.49,12.441],
    ],
    faces: [
      [6,5,3],
      [3,4,0],
      [5,6,1],
      [5,1,2],
      [6,3,0],
      [7,3,5],
      [5,8,7],
      [4,10,0],
      [9,0,10],
      [10,4,3],
      [3,7,10],
      [6,12,11],
      [11,1,6],
      [1,11,2],
      [13,2,11],
      [13,5,2],
      [5,13,8],
      [0,9,6],
      [12,6,9],
      [11,12,8],
      [8,13,11],
      [7,9,10],
      [12,7,8],
      [7,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.175,1.306],[0.06,3.48]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.13,0.72],[4.32,6.42,0.65],[7.43,9.52,0.65],[10.53,12.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.26,
    sill: false,
    ledge: 3.65,
    top: {"center":1.9,"width":2.72,"peak":18.0,"eave":13.11,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "blauwburgwal-5-amsterdam",
  name: "Blauwburgwal 5",
  description: "De gevel aan de waterzijde is circa 3,8 m breed met halsgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01347/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
