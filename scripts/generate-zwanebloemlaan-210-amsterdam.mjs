// Zwanebloemlaan 210 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088258",
  origin: [128291.1,485167.42],
  groundHeight: 43.868,
  groundSamplePoints: [[4.85,5.53],[5.704,4.779],[3.995,6.28],[5.543,6.318]],
  groundNapM: 0.878,
  parts: [
  {
    vertices: [
      [-5.672,-3.03,-0.55],
      [2.251,6.014,-0.55],
      [5.669,3.01,-0.55],
      [-2.269,-6.017,-0.55],
      [5.465,3.189,-0.55],
      [-0.449,2.932,-0.55],
      [5.465,3.189,6.197],
      [2.251,6.014,6.241],
      [5.465,3.189,11.885],
      [2.902,0.412,6.16],
      [2.902,0.412,11.831],
      [5.669,3.01,11.89],
      [-0.449,2.932,11.76],
      [-0.449,2.932,6.2],
      [-5.672,-3.03,11.65],
      [-2.269,-6.017,11.722],
      [2.286,0.602,6.164],
      [2.286,0.602,11.818],
    ],
    faces: [
      [5,2,3],
      [3,0,5],
      [5,1,4],
      [2,5,4],
      [1,7,6],
      [6,4,1],
      [10,6,9],
      [6,10,8],
      [6,8,11],
      [2,4,6],
      [6,11,2],
      [13,5,0],
      [13,14,12],
      [14,13,0],
      [13,1,5],
      [1,13,7],
      [14,0,3],
      [3,15,14],
      [2,11,15],
      [15,3,2],
      [16,17,9],
      [10,9,17],
      [13,12,16],
      [17,16,12],
      [6,7,16],
      [16,9,6],
      [13,16,7],
      [11,8,10],
      [12,14,17],
      [15,11,10],
      [15,17,14],
      [15,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.668,3.014],[2.25,6.017]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.16,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-210-amsterdam",
  name: "Zwanebloemlaan 210",
  description: "De gevel aan de waterzijde is circa 4,55 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00923/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
