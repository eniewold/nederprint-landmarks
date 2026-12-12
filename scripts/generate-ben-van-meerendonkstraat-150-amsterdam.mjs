// Ben van Meerendonkstraat 150 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252053",
  origin: [129383.55,484654.51],
  groundHeight: 44.729,
  groundSamplePoints: [[-5.181,-5.897],[-4.159,-6.795],[-6.204,-4.998],[-5.875,-6.685]],
  groundNapM: 1.739,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.245,-6.68,-0.55],
      [-6.334,-3.084,-0.55],
      [2.268,6.7,-0.55],
      [2.828,6.174,-0.55],
      [6.342,3.088,-0.55],
      [1.425,-2.505,-0.55],
      [-2.608,1.155,-0.55],
      [-2.608,1.155,9.569],
      [-2.608,1.155,6.711],
      [1.425,-2.505,6.728],
      [1.425,-2.505,9.59],
      [-6.334,-3.084,6.626],
      [2.828,6.174,9.717],
      [2.268,6.7,9.714],
      [-2.245,-6.68,6.644],
      [6.342,3.088,9.737],
    ],
    faces: [
      [5,0,1],
      [3,6,2],
      [3,4,5],
      [6,5,1],
      [6,3,5],
      [7,8,9],
      [9,10,7],
      [11,6,1],
      [6,11,8],
      [2,13,3],
      [12,3,13],
      [8,2,6],
      [8,7,13],
      [2,8,13],
      [11,1,0],
      [0,14,11],
      [5,9,14],
      [14,0,5],
      [3,12,4],
      [15,4,12],
      [4,15,9],
      [9,5,4],
      [10,9,15],
      [8,11,9],
      [14,9,11],
      [13,7,12],
      [10,15,12],
      [10,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.335,-3.085],[-2.245,-6.68]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.02,0.72],[4.21,5.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.6,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-150-amsterdam",
  name: "Ben van Meerendonkstraat 150",
  description: "De gevel aan de waterzijde is circa 5,45 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02793/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
