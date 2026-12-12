// Jacob van Lennepkade 90–92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151346",
  origin: [119835.25,486486.84],
  groundHeight: 43.474,
  groundSamplePoints: [[2.874,-6.524],[6.265,-5.001],[-0.518,-8.046],[3.304,-7.481]],
  groundNapM: 0.484,
  parts: [
  {
    vertices: [
      [-3.169,4.572,-0.55],
      [-3.839,6.112,-0.55],
      [-1.46,7.191,-0.55],
      [-0.789,5.602,-0.55],
      [4.6,8.009,-0.55],
      [9.104,-2.233,-0.55],
      [-4.46,-8.326,-0.55],
      [-8.949,1.969,-0.55],
      [-0.789,5.602,13.981],
      [-1.46,7.191,13.979],
      [4.6,8.009,13.978],
      [-3.839,6.112,13.981],
      [-3.169,4.572,13.983],
      [-8.949,1.969,13.987],
      [-4.46,-8.326,14.001],
      [9.104,-2.233,13.992],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [0,5,6],
      [5,0,3],
      [2,9,3],
      [8,3,9],
      [3,8,10],
      [10,4,3],
      [11,1,0],
      [0,12,11],
      [1,11,9],
      [9,2,1],
      [7,13,12],
      [12,0,7],
      [13,7,6],
      [6,14,13],
      [15,6,5],
      [6,15,14],
      [4,10,5],
      [15,5,10],
      [13,14,12],
      [9,11,8],
      [15,10,8],
      [15,12,14],
      [12,8,11],
      [12,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.462,-8.338],[9.103,-2.246]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.31,0.72],[4.5,6.76,0.65],[7.77,10.04,0.65],[11.05,13.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.95,
    sill: false,
    ledge: 3.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-9092-amsterdam",
  name: "Jacob van Lennepkade 90–92",
  description: "De gevel aan de waterzijde is circa 14,87 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00613/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
