// Jacob van Lennepkade 394 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158887",
  origin: [119058.31,486181.3],
  groundHeight: 44.065,
  groundSamplePoints: [[2.798,-7.026],[3.827,-6.63],[1.768,-7.421],[3.175,-8.006]],
  groundNapM: 1.075,
  parts: [
  {
    vertices: [
      [0.254,-6.565,-0.55],
      [-4.514,5.861,-0.55],
      [-2.306,6.708,-0.55],
      [-1.562,4.77,-0.55],
      [0.351,5.502,-0.55],
      [4.373,-4.982,-0.55],
      [-3.956,4.408,-0.55],
      [-1.582,4.819,-0.55],
      [-1.582,4.819,12.789],
      [-2.306,6.708,12.681],
      [-1.562,4.77,15.46],
      [-1.582,4.819,15.458],
      [-3.956,4.408,12.72],
      [-3.956,4.408,15.464],
      [-4.514,5.861,12.637],
      [0.254,-6.565,15.902],
      [4.373,-4.982,15.86],
      [0.351,5.502,15.441],
    ],
    faces: [
      [6,1,2],
      [3,4,5],
      [3,0,6],
      [6,2,7],
      [0,3,5],
      [6,7,3],
      [2,9,7],
      [8,7,9],
      [8,11,10],
      [3,7,8],
      [8,10,3],
      [12,13,8],
      [11,8,13],
      [1,14,2],
      [9,2,14],
      [14,1,6],
      [6,12,14],
      [16,0,5],
      [0,16,15],
      [3,10,17],
      [17,4,3],
      [4,17,5],
      [16,5,17],
      [12,6,0],
      [12,15,13],
      [15,12,0],
      [8,9,12],
      [14,12,9],
      [10,11,13],
      [16,17,10],
      [13,15,10],
      [16,10,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.254,-6.557],[4.373,-4.974]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.71,3.17,0.72],[4.29,6.27,0.65],[7.29,9.27,0.65],[10.23,12.21,0.65],[13.18,15.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.82,
    sill: false,
    ledge: 3.52,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-394-amsterdam",
  name: "Jacob van Lennepkade 394",
  description: "De gevel aan de waterzijde is circa 4,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01545/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
