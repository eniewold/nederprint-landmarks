// Jacob van Lennepkade 384 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158912",
  origin: [119077.86,486188.59],
  groundHeight: 44.287,
  groundSamplePoints: [[2.579,-6.882],[1.598,-7.26],[3.56,-6.504],[2.957,-7.861]],
  groundNapM: 1.297,
  parts: [
  {
    vertices: [
      [4.056,-4.875,-0.55],
      [0.133,-6.387,-0.55],
      [-3.888,4.085,-0.55],
      [-1.974,4.82,-0.55],
      [-2.495,6.176,-0.55],
      [-0.482,6.948,-0.55],
      [-0.173,6.144,-0.55],
      [-3.482,4.242,-0.55],
      [-2.495,6.176,12.752],
      [-1.974,4.82,12.999],
      [-3.482,4.242,15.557],
      [-3.482,4.242,12.811],
      [-3.888,4.085,15.561],
      [0.133,-6.387,15.947],
      [4.056,-4.875,15.904],
      [-3.286,3.727,15.576],
      [-3.286,3.727,12.904],
      [-0.173,6.144,13.149],
      [-0.482,6.948,13.003],
      [-0.173,6.144,15.498],
    ],
    faces: [
      [6,4,5],
      [3,6,0],
      [7,1,2],
      [1,7,3],
      [4,6,3],
      [1,3,0],
      [8,4,3],
      [3,9,8],
      [2,12,11],
      [11,7,2],
      [10,11,12],
      [14,1,0],
      [1,14,13],
      [12,2,1],
      [1,13,12],
      [7,11,3],
      [9,3,11],
      [11,10,16],
      [15,16,10],
      [5,18,6],
      [17,6,18],
      [4,8,5],
      [18,5,8],
      [17,19,14],
      [0,6,17],
      [17,14,0],
      [16,15,17],
      [19,17,15],
      [13,14,15],
      [10,12,15],
      [19,15,14],
      [13,15,12],
      [9,11,16],
      [18,8,17],
      [9,16,17],
      [9,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.132,-6.378],[4.055,-4.866]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.74,2.7,0.72],[3.96,5.46,0.65],[6.47,7.97,0.65],[8.98,10.48,0.65],[11.49,12.99,0.65],[14.0,15.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.86,
    sill: false,
    ledge: 3.01,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-384-amsterdam",
  name: "Jacob van Lennepkade 384",
  description: "De gevel aan de waterzijde is circa 4,2 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01540/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
