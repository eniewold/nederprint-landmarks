// Recht Boomssloot 92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182081",
  origin: [122096.43,487200.17],
  groundHeight: 44.283,
  groundSamplePoints: [[2.939,3.044],[2.129,3.846],[3.749,2.241],[3.678,3.79]],
  groundNapM: 1.293,
  parts: [
  {
    vertices: [
      [-0.346,-3.685,-0.55],
      [-3.622,-0.512,-0.55],
      [0.369,3.674,-0.55],
      [3.61,0.466,-0.55],
      [0.725,-2.561,-0.55],
      [-2.538,0.624,-0.55],
      [-1.301,1.922,-0.55],
      [1.947,-1.279,-0.55],
      [1.947,-1.279,10.708],
      [3.61,0.466,8.375],
      [0.369,3.674,8.418],
      [-1.301,1.922,10.763],
      [0.725,-2.561,8.786],
      [-2.538,0.624,8.817],
      [-3.622,-0.512,9.047],
      [-0.346,-3.685,9.014],
    ],
    faces: [
      [4,0,1],
      [3,6,2],
      [6,3,7],
      [5,4,1],
      [6,7,5],
      [4,5,7],
      [3,9,7],
      [8,7,9],
      [10,2,6],
      [6,11,10],
      [2,10,9],
      [9,3,2],
      [7,8,12],
      [12,4,7],
      [13,5,1],
      [1,14,13],
      [15,1,0],
      [1,15,14],
      [13,6,5],
      [6,13,11],
      [4,12,0],
      [15,0,12],
      [11,8,9],
      [9,10,11],
      [12,8,13],
      [11,13,8],
      [13,14,12],
      [15,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.609,0.48],[0.369,3.689]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.72,0.72],[5.8,8.21,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 8.85,
    sill: true,
    ledge: 5.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-92-amsterdam",
  name: "Recht Boomssloot 92",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01160/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
