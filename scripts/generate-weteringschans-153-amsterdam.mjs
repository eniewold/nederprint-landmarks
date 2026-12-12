// Weteringschans 153 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176214",
  origin: [121125.27,485886.78],
  groundHeight: 43.646,
  groundSamplePoints: [[-2.917,1.749],[-1.717,3.331],[-4.117,0.167],[-3.754,2.384]],
  groundNapM: 0.656,
  parts: [
  {
    vertices: [
      [-4.087,-2.276,-0.55],
      [-3.674,-1.764,-0.55],
      [-3.874,-1.747,-0.55],
      [0.56,4.1,-0.55],
      [3.571,2.893,-0.55],
      [0.761,-3.798,-0.55],
      [-0.608,-3.369,-0.55],
      [-3.46,-2.473,-0.55],
      [1.761,3.619,-0.55],
      [0.761,-3.798,7.872],
      [3.571,2.893,8.468],
      [0.56,4.1,9.167],
      [-3.874,-1.747,8.324],
      [-0.608,-3.369,9.722],
      [1.761,3.619,11.006],
      [-3.674,-1.764,8.582],
      [-4.087,-2.276,8.477],
      [-3.46,-2.473,9.395],
      [-1.238,-1.647,11.458],
    ],
    faces: [
      [1,7,0],
      [1,2,3],
      [5,8,4],
      [8,5,6],
      [7,1,6],
      [6,3,8],
      [3,6,1],
      [4,10,9],
      [9,5,4],
      [12,3,2],
      [3,12,11],
      [9,6,5],
      [6,9,13],
      [3,11,8],
      [14,8,11],
      [8,14,10],
      [10,4,8],
      [16,1,0],
      [1,16,15],
      [16,0,7],
      [7,17,16],
      [12,2,1],
      [1,15,12],
      [17,7,6],
      [6,13,17],
      [18,17,13],
      [10,14,18],
      [13,9,10],
      [10,18,13],
      [15,18,14],
      [15,11,12],
      [15,16,17],
      [11,15,14],
      [18,15,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.558,4.098],[-4.241,-2.231]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.84,0.72],[4.03,5.77,0.65],[6.78,8.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.16,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringschans-153-amsterdam",
  name: "Weteringschans 153",
  description: "De gevel aan de waterzijde is circa 7,94 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_01192/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
