// Ben van Meerendonkstraat 74 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012079849",
  origin: [129151.23,484860.26],
  groundHeight: 45.28,
  groundSamplePoints: [[-4.198,-4.789],[-3.24,-5.63],[-5.156,-3.947],[-4.891,-5.577]],
  groundNapM: 2.29,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.39,-5.457,-0.55],
      [-5.223,-2.091,-0.55],
      [1.533,5.61,-0.55],
      [1.758,5.414,-0.55],
      [1.597,5.231,-0.55],
      [4.984,2.257,-0.55],
      [5.144,2.44,-0.55],
      [5.367,2.243,-0.55],
      [1.758,5.414,9.211],
      [-5.223,-2.091,9.175],
      [-1.39,-5.457,9.124],
      [5.144,2.44,9.165],
      [4.984,2.257,9.164],
      [5.367,2.243,9.162],
      [1.597,5.231,9.21],
      [1.533,5.61,9.214],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [10,1,0],
      [1,10,9],
      [12,6,5],
      [6,12,11],
      [6,11,13],
      [13,7,6],
      [7,13,10],
      [10,0,7],
      [4,14,12],
      [12,5,4],
      [3,8,14],
      [14,4,3],
      [2,15,8],
      [8,3,2],
      [9,2,1],
      [2,9,15],
      [14,8,15],
      [13,11,12],
      [9,10,12],
      [14,15,9],
      [13,12,10],
      [12,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.223,-2.091],[-1.391,-5.458]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.73,0.65],[6.74,8.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.1,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-74-amsterdam",
  name: "Ben van Meerendonkstraat 74",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00132/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
