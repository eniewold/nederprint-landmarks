// Jacob van Lennepkade 67 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159900",
  origin: [120051.72,486521.1],
  groundHeight: 43.864,
  groundSamplePoints: [[-3.412,7.023],[-4.646,6.448],[-2.179,7.597],[-3.856,7.975]],
  groundNapM: 0.874,
  parts: [
  {
    vertices: [
      [0.41,-7.019,-0.55],
      [0.049,-6.03,-0.55],
      [-5.309,4.662,-0.55],
      [-0.374,6.959,-0.55],
      [5.234,-4.767,-0.55],
      [0.049,-6.03,15.702],
      [0.41,-7.019,15.652],
      [5.234,-4.767,15.697],
      [-5.309,4.662,16.263],
      [-0.374,6.959,16.308],
    ],
    faces: [
      [1,2,3],
      [1,4,0],
      [4,1,3],
      [6,1,0],
      [1,6,5],
      [6,0,4],
      [4,7,6],
      [5,2,1],
      [2,5,8],
      [2,8,3],
      [9,3,8],
      [3,9,7],
      [7,4,3],
      [5,6,7],
      [9,8,5],
      [5,7,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.375,6.948],[-5.31,4.65]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.54,0.72],[4.62,6.69,0.58],[7.59,9.65,0.58],[10.55,12.62,0.58],[13.52,15.58,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 16.22,
    sill: true,
    ledge: 4.06,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-67-amsterdam",
  name: "Jacob van Lennepkade 67",
  description: "De gevel aan de waterzijde is circa 5,44 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01109/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
