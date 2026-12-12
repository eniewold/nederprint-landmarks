// Nieuwe Prinsengracht 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170298",
  origin: [122349.23,486282.24],
  groundHeight: 44.082,
  groundSamplePoints: [[-2.87,8.987],[-4.059,8.634],[-1.682,9.341],[-3.17,9.994]],
  groundNapM: 1.092,
  parts: [
  {
    vertices: [
      [-4.866,6.988,-0.55],
      [-0.111,8.404,-0.55],
      [5.164,-9.393,-0.55],
      [3.067,-10.014,-0.55],
      [1.652,-5.238,-0.55],
      [-1.008,-6.025,-0.55],
      [3.762,-4.664,-0.55],
      [-0.754,-5.95,-0.55],
      [-4.866,6.988,17.662],
      [-1.008,-6.025,17.004],
      [5.164,-9.393,14.266],
      [3.762,-4.664,14.285],
      [3.067,-10.014,14.294],
      [-0.754,-5.95,17.009],
      [-0.754,-5.95,14.345],
      [-0.777,-5.871,14.346],
      [-0.777,-5.871,17.013],
      [1.652,-5.238,14.313],
      [-0.111,8.404,17.748],
      [3.762,-4.664,17.088],
    ],
    faces: [
      [4,0,1],
      [6,2,3],
      [0,7,5],
      [4,6,3],
      [7,0,4],
      [6,4,1],
      [9,0,5],
      [0,9,8],
      [6,11,10],
      [10,2,6],
      [10,3,2],
      [3,10,12],
      [15,16,13],
      [13,14,15],
      [14,5,7],
      [14,13,9],
      [5,14,9],
      [17,7,4],
      [7,17,14],
      [12,4,3],
      [4,12,17],
      [0,8,1],
      [18,1,8],
      [1,18,11],
      [11,6,1],
      [19,11,18],
      [16,15,11],
      [11,19,16],
      [9,13,16],
      [18,8,16],
      [16,19,18],
      [9,16,8],
      [12,10,11],
      [15,14,17],
      [17,12,11],
      [11,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.108,8.401],[-4.862,6.986]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.9,0.72],[4.98,7.31,0.58],[8.21,10.53,0.58],[11.43,13.76,0.58],[14.66,16.99,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.63,
    sill: true,
    ledge: 4.42,
    top: {"center":2.48,"width":3.88,"peak":20.61,"eave":17.48,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-52-amsterdam",
  name: "Nieuwe Prinsengracht 52",
  description: "De gevel aan de waterzijde is circa 4,96 m breed met tuitgevel. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02393/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
