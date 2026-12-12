// Prinsengracht 554 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172816",
  origin: [120941.32,486221.91],
  groundHeight: 43.819,
  groundSamplePoints: [[6.941,6.064],[7.781,5.134],[6.101,6.994],[7.72,6.768]],
  groundNapM: 0.829,
  parts: [
  {
    vertices: [
      [4.258,7.014,-0.55],
      [7.619,3.294,-0.55],
      [-0.872,-4.578,-0.55],
      [-2.376,-2.954,-0.55],
      [-6.949,-7.19,-0.55],
      [-8.851,-5.139,-0.55],
      [-1.251,-4.168,-0.55],
      [-3.901,-0.549,-0.55],
      [7.619,3.294,15.036],
      [4.258,7.014,15.09],
      [-3.901,-0.549,12.071],
      [-3.901,-0.549,15.076],
      [-8.851,-5.139,12.251],
      [-6.949,-7.19,12.414],
      [-2.376,-2.954,12.248],
      [-1.251,-4.168,12.345],
      [-1.251,-4.168,15.027],
      [-0.872,-4.578,15.021],
    ],
    faces: [
      [6,1,2],
      [1,6,3],
      [3,4,5],
      [1,7,0],
      [7,1,3],
      [7,3,5],
      [0,9,8],
      [8,1,0],
      [10,11,9],
      [0,7,10],
      [10,9,0],
      [12,5,4],
      [4,13,12],
      [14,4,3],
      [4,14,13],
      [5,12,10],
      [10,7,5],
      [14,3,6],
      [6,15,14],
      [11,10,15],
      [15,16,11],
      [15,6,2],
      [15,17,16],
      [17,15,2],
      [17,2,1],
      [1,8,17],
      [12,13,14],
      [14,15,10],
      [10,12,14],
      [11,16,8],
      [8,9,11],
      [17,8,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.619,3.299],[4.259,7.019]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.14,0.72],[5.22,7.67,0.58],[8.57,11.02,0.58],[11.92,14.37,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.01,
    sill: true,
    ledge: 4.66,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-554-amsterdam",
  name: "Prinsengracht 554",
  description: "De gevel aan de waterzijde is circa 5,01 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02499/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
