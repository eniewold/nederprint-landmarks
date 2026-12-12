// Admiralengracht 106 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088716",
  origin: [118953.06,486843.82],
  groundHeight: 43.451,
  groundSamplePoints: [[-5.988,-1.091],[-5.677,-2.78],[-6.3,0.598],[-7.021,-1.282]],
  groundNapM: 0.461,
  parts: [
  {
    vertices: [
      [5.27,-2.547,-0.55],
      [-4.038,-4.235,-0.55],
      [-5.286,2.521,-0.55],
      [4.044,4.211,-0.55],
      [0.429,3.557,-0.55],
      [1.311,-3.265,-0.55],
      [4.044,4.211,12.511],
      [0.429,3.557,12.544],
      [0.861,2.116,14.566],
      [0.861,2.116,12.534],
      [0.429,3.557,14.571],
      [-5.286,2.521,14.707],
      [-4.038,-4.235,14.698],
      [5.27,-2.547,12.471],
      [1.311,-3.265,12.507],
      [1.311,-3.265,14.571],
    ],
    faces: [
      [5,2,4],
      [4,3,0],
      [2,5,1],
      [5,4,0],
      [4,7,6],
      [6,3,4],
      [7,10,8],
      [8,9,7],
      [12,2,1],
      [2,12,11],
      [3,6,13],
      [13,0,3],
      [2,11,7],
      [7,4,2],
      [10,7,11],
      [14,1,5],
      [14,15,12],
      [1,14,12],
      [9,8,15],
      [15,14,9],
      [13,5,0],
      [5,13,14],
      [11,12,8],
      [8,10,11],
      [15,8,12],
      [6,7,9],
      [14,13,9],
      [6,9,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.285,2.532],[-4.037,-4.224]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.71,0.65],[6.72,8.48,0.65],[9.49,11.25,0.65],[12.26,14.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.65,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-106-amsterdam",
  name: "Admiralengracht 106",
  description: "De gevel aan de waterzijde is circa 6,87 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01201/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
