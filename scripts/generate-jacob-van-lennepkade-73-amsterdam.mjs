// Jacob van Lennepkade 73 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100709",
  origin: [120035.03,486514.81],
  groundHeight: 44.193,
  groundSamplePoints: [[-2.818,5.896],[-1.339,6.576],[-4.296,5.216],[-3.256,6.85]],
  groundNapM: 1.203,
  parts: [
  {
    vertices: [
      [5.132,-3.396,-0.55],
      [-0.597,-6.011,-0.55],
      [-5.209,3.322,-0.55],
      [0.704,6.041,-0.55],
      [-0.597,-6.011,15.765],
      [5.132,-3.396,15.655],
      [0.704,6.041,16.015],
      [-5.209,3.322,16.128],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.703,6.029],[-5.21,3.31]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,6.25,0.65],[7.26,9.28,0.65],[10.29,12.31,0.65],[13.32,15.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.99,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-73-amsterdam",
  name: "Jacob van Lennepkade 73",
  description: "De gevel aan de waterzijde is circa 6,51 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01106/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
