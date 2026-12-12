// Jacob van Lennepkade 161 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161935",
  origin: [119410.0,486249.94],
  groundHeight: 43.793,
  groundSamplePoints: [[-3.003,8.143],[-1.918,8.56],[-4.089,7.725],[-3.38,9.123]],
  groundNapM: 0.803,
  parts: [
  {
    vertices: [
      [-4.691,6.037,-0.55],
      [-0.349,7.705,-0.55],
      [4.291,-4.353,-0.55],
      [2.161,-5.173,-0.55],
      [3.273,-8.065,-0.55],
      [1.064,-8.915,-0.55],
      [2.905,-7.108,-0.55],
      [0.4,-7.191,-0.55],
      [-0.349,7.705,15.64],
      [-4.691,6.037,15.643],
      [2.802,-7.234,15.129],
      [2.802,-7.234,12.538],
      [2.905,-7.108,12.537],
      [2.905,-7.108,15.132],
      [2.161,-5.173,15.202],
      [4.291,-4.353,15.201],
      [1.064,-8.915,12.585],
      [3.273,-8.065,12.442],
      [0.4,-7.191,12.755],
      [0.4,-7.191,15.161],
      [0.818,-6.155,12.784],
      [0.818,-6.155,15.188],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [3,7,0],
      [1,3,0],
      [7,6,5],
      [6,7,3],
      [0,9,8],
      [8,1,0],
      [12,13,10],
      [10,11,12],
      [15,3,2],
      [3,15,14],
      [1,8,15],
      [15,2,1],
      [17,5,4],
      [5,17,16],
      [3,14,12],
      [12,6,3],
      [13,12,14],
      [6,12,17],
      [17,4,6],
      [16,7,5],
      [7,16,18],
      [18,0,7],
      [18,19,9],
      [0,18,9],
      [20,21,19],
      [19,18,20],
      [10,20,11],
      [20,10,21],
      [17,12,11],
      [18,16,11],
      [11,20,18],
      [17,11,16],
      [9,19,21],
      [15,8,14],
      [10,13,21],
      [9,21,14],
      [9,14,8],
      [14,21,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.348,7.717],[-4.69,6.048]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.95,0.72],[4.14,6.09,0.65],[7.1,9.04,0.65],[10.05,12.0,0.65],[13.01,14.95,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.59,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-161-amsterdam",
  name: "Jacob van Lennepkade 161",
  description: "De gevel aan de waterzijde is circa 4,65 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00418/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
