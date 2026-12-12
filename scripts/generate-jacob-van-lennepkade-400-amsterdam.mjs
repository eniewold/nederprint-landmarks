// Jacob van Lennepkade 400 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166172",
  origin: [119046.67,486176.61],
  groundHeight: 43.939,
  groundSamplePoints: [[2.567,-6.898],[1.575,-7.279],[3.558,-6.517],[2.943,-7.878]],
  groundNapM: 0.949,
  parts: [
  {
    vertices: [
      [4.066,-4.883,-0.55],
      [0.1,-6.409,-0.55],
      [-3.861,3.914,-0.55],
      [-1.876,4.673,-0.55],
      [-2.521,6.354,-0.55],
      [-0.537,7.116,-0.55],
      [0.003,5.708,-0.55],
      [-3.752,3.629,-0.55],
      [-2.521,6.354,12.634],
      [-1.876,4.673,12.742],
      [-0.537,7.116,12.626],
      [-3.861,3.914,12.751],
      [-3.752,3.629,12.769],
      [-3.752,3.629,15.395],
      [0.1,-6.409,15.79],
      [0.003,5.708,12.717],
      [4.066,-4.883,15.778],
      [0.003,5.708,15.361],
    ],
    faces: [
      [6,4,5],
      [3,1,7],
      [7,2,3],
      [4,6,3],
      [1,3,0],
      [0,3,6],
      [8,4,3],
      [3,9,8],
      [4,8,10],
      [10,5,4],
      [2,11,9],
      [9,3,2],
      [11,2,7],
      [7,12,11],
      [12,7,1],
      [12,14,13],
      [14,12,1],
      [5,10,6],
      [15,6,10],
      [15,17,16],
      [0,6,15],
      [15,16,0],
      [16,1,0],
      [1,16,14],
      [12,13,17],
      [17,15,12],
      [14,16,13],
      [17,13,16],
      [9,11,12],
      [10,8,15],
      [9,12,15],
      [9,15,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.099,-6.4],[4.066,-4.876]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.66,3.12,0.72],[4.23,6.21,0.65],[7.07,9.05,0.65],[9.95,11.93,0.65],[12.95,14.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.73,
    sill: false,
    ledge: 3.5,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-400-amsterdam",
  name: "Jacob van Lennepkade 400",
  description: "De gevel aan de waterzijde is circa 4,25 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01547/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
