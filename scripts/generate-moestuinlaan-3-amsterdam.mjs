// Moestuinlaan 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012091397",
  origin: [121900.3,491250.55],
  groundHeight: 44.54,
  groundSamplePoints: [[-3.9,3.074],[-4.97,1.719],[-2.83,4.43],[-4.724,3.725]],
  groundNapM: 1.55,
  parts: [
  {
    vertices: [
      [-0.574,4.565,-0.55],
      [-0.417,4.742,-0.55],
      [4.973,0.495,-0.55],
      [0.695,-4.937,-0.55],
      [-4.979,-0.457,-0.55],
      [-0.815,4.818,-0.55],
      [3.31,1.805,-0.55],
      [-2.029,3.281,-0.55],
      [-4.979,-0.457,8.992],
      [0.695,-4.937,9.041],
      [-0.574,4.565,6.267],
      [-0.815,4.818,6.267],
      [-0.417,4.742,6.254],
      [4.973,0.495,9.15],
      [-2.029,3.281,9.067],
      [-2.029,3.281,6.371],
      [-0.387,1.856,9.08],
      [-0.387,1.856,6.358],
      [3.31,1.805,6.216],
      [3.31,1.805,9.136],
      [2.777,1.433,6.25],
      [2.777,1.433,9.125],
    ],
    faces: [
      [6,2,3],
      [3,4,7],
      [7,5,0],
      [0,1,6],
      [6,3,7],
      [7,0,6],
      [8,4,3],
      [3,9,8],
      [5,11,10],
      [10,0,5],
      [12,1,0],
      [0,10,12],
      [2,13,9],
      [9,3,2],
      [15,7,4],
      [15,8,14],
      [8,15,4],
      [11,5,7],
      [7,15,11],
      [15,14,16],
      [16,17,15],
      [18,19,13],
      [2,6,18],
      [18,13,2],
      [20,21,19],
      [19,18,20],
      [17,16,21],
      [21,20,17],
      [1,12,18],
      [18,6,1],
      [13,19,21],
      [8,9,16],
      [16,14,8],
      [13,21,9],
      [16,9,21],
      [10,17,12],
      [11,15,10],
      [18,12,20],
      [17,10,15],
      [20,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.7,4.949],[-4.98,-0.473]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.86,0.72],[4.05,5.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.27,
    sill: false,
    ledge: 3.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-3-amsterdam",
  name: "Moestuinlaan 3",
  description: "De gevel aan de waterzijde is circa 6,91 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-10-03_11-26-22_00363/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
