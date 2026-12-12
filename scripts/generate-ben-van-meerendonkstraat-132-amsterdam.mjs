// Ben van Meerendonkstraat 132 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252056",
  origin: [129347.0,484686.64],
  groundHeight: 44.752,
  groundSamplePoints: [[-5.192,-5.919],[-4.175,-6.812],[-6.209,-5.026],[-5.884,-6.708]],
  groundNapM: 1.762,
  parts: [
  {
    vertices: [
      [-2.267,-6.69,-0.55],
      [-6.335,-3.118,-0.55],
      [2.272,6.682,-0.55],
      [6.337,3.111,-0.55],
      [1.674,-2.201,-0.55],
      [-2.891,0.803,-0.55],
      [-2.891,0.803,9.568],
      [-2.891,0.803,6.703],
      [1.674,-2.201,6.688],
      [1.674,-2.201,9.581],
      [-2.267,-6.69,6.61],
      [-6.335,-3.118,6.634],
      [2.272,6.682,9.674],
      [6.337,3.111,9.677],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [9,7,8],
      [7,9,6],
      [4,8,10],
      [10,0,4],
      [11,5,1],
      [5,11,7],
      [7,2,5],
      [7,6,12],
      [2,7,12],
      [2,12,3],
      [13,3,12],
      [3,13,8],
      [8,4,3],
      [9,8,13],
      [10,1,0],
      [1,10,11],
      [12,6,9],
      [9,13,12],
      [8,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.335,-3.119],[-2.267,-6.69]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,5.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.58,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-132-amsterdam",
  name: "Ben van Meerendonkstraat 132",
  description: "De gevel aan de waterzijde is circa 5,41 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02815/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
