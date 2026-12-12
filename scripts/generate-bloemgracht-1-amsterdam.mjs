// Bloemgracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174411",
  origin: [120663.64,487583.13],
  groundHeight: 43.991,
  groundSamplePoints: [[-0.102,4.299],[3.601,5.658],[-3.806,2.94],[-0.464,5.285]],
  groundNapM: 1.001,
  parts: [
  {
    vertices: [
      [-7.043,0.322,-0.55],
      [7.771,5.759,-0.55],
      [7.88,5.679,-0.55],
      [7.925,5.647,-0.55],
      [3.749,-2.071,-0.55],
      [-4.957,-5.299,-0.55],
      [5.867,1.809,-0.55],
      [-6.072,-2.294,-0.55],
      [3.749,-2.071,10.672],
      [5.867,1.809,16.334],
      [7.771,5.759,11.325],
      [-7.043,0.322,11.804],
      [7.88,5.679,11.503],
      [-4.957,-5.299,10.22],
      [7.925,5.647,11.576],
      [-6.072,-2.294,16.297],
    ],
    faces: [
      [2,3,6],
      [7,4,5],
      [6,0,1],
      [1,2,6],
      [0,4,7],
      [4,0,6],
      [6,9,8],
      [8,4,6],
      [0,11,10],
      [10,1,0],
      [1,10,2],
      [12,2,10],
      [13,5,4],
      [4,8,13],
      [3,14,6],
      [9,6,14],
      [11,0,7],
      [7,15,11],
      [13,7,5],
      [7,13,15],
      [2,12,3],
      [14,3,12],
      [8,15,13],
      [15,8,9],
      [10,11,9],
      [9,14,12],
      [15,9,11],
      [9,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.77,5.75],[-7.044,0.314]],
    margin: 0.24,
    bays: 7,
    entrance: 3,
    storeys: [[0.38,4.28,0.72],[5.23,7.82,0.58],[8.72,11.31,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.23,
    sill: true,
    ledge: 4.95,
  },
  {
    line: [[3.748,-2.079],[7.77,5.75]],
    margin: 0.7,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.27,0.58],[4.35,6.14,0.58],[7.04,8.84,0.58],[9.74,11.53,0.58]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-1-amsterdam",
  name: "Bloemgracht 1",
  description: "De gevel aan de waterzijde is circa 15,78 m breed met een uitstekende daklijst. Het model heeft 7 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00713/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
