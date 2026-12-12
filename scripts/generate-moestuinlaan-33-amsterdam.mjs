// Moestuinlaan 33 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012115457",
  origin: [121950.46,491444.73],
  groundHeight: 44.424,
  groundSamplePoints: [[-5.468,1.515],[-4.933,3.442],[-6.003,-0.412],[-4.456,1.234]],
  groundNapM: 1.434,
  parts: [
  {
    vertices: [
      [2.081,-4.719,-0.55],
      [-4.225,-2.966,-0.55],
      [-2.085,4.742,-0.55],
      [4.224,2.988,-0.55],
      [-3.773,-1.339,-0.55],
      [-3.116,1.026,-0.55],
      [-2.33,1.566,9.207],
      [-2.33,1.566,5.829],
      [-2.99,-0.211,5.837],
      [-2.99,-0.211,9.227],
      [-3.065,0.523,9.229],
      [-3.065,0.523,5.726],
      [-2.085,4.742,9.2],
      [-3.116,1.026,5.65],
      [-3.116,1.026,9.231],
      [2.081,-4.719,9.071],
      [4.224,2.988,9.006],
      [-2.853,-1.557,6.04],
      [-2.853,-1.557,9.223],
      [-4.225,-2.966,9.265],
      [-3.773,-1.339,5.729],
      [-3.773,-1.339,9.251],
    ],
    faces: [
      [5,2,3],
      [4,0,1],
      [0,5,3],
      [5,0,4],
      [6,7,8],
      [8,9,6],
      [7,6,10],
      [10,11,7],
      [13,2,5],
      [13,14,12],
      [2,13,12],
      [3,16,0],
      [15,0,16],
      [2,12,16],
      [16,3,2],
      [9,8,17],
      [17,18,9],
      [15,1,0],
      [1,15,19],
      [13,5,4],
      [4,20,13],
      [14,13,11],
      [11,10,14],
      [20,21,17],
      [18,17,21],
      [20,4,1],
      [20,19,21],
      [19,20,1],
      [11,13,20],
      [8,7,11],
      [20,17,8],
      [8,11,20],
      [6,9,18],
      [14,10,6],
      [15,16,6],
      [21,19,18],
      [12,14,6],
      [15,18,19],
      [12,6,16],
      [6,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.085,4.727],[-4.225,-2.981]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.77,0.65],[6.78,8.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.16,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "moestuinlaan-33-amsterdam",
  name: "Moestuinlaan 33",
  description: "De gevel aan de waterzijde is circa 8,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_02086/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
