// Zwanebloemlaan 98–100 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065024",
  origin: [128118.01,485318.4],
  groundHeight: 43.915,
  groundSamplePoints: [[5.333,6.07],[4.213,7.053],[6.453,5.087],[6.026,6.86]],
  groundNapM: 0.925,
  parts: [
  {
    vertices: [
      [2.204,7.018,-0.55],
      [6.683,3.087,-0.55],
      [-2.196,-7.027,-0.55],
      [-6.675,-3.094,-0.55],
      [-2.19,2.014,-0.55],
      [2.437,-1.75,-0.55],
      [2.204,7.018,9.128],
      [-2.19,2.014,6.316],
      [-2.19,2.014,9.09],
      [2.437,-1.75,6.368],
      [2.437,-1.75,9.134],
      [-6.675,-3.094,6.204],
      [6.683,3.087,9.171],
      [-2.196,-7.027,6.252],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.682,3.09],[2.203,7.022]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.73,0.65],[6.74,8.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.09,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-98100-amsterdam",
  name: "Zwanebloemlaan 98–100",
  description: "De gevel aan de waterzijde is circa 5,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00877/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
