// Jacob van Lennepkade 348 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164576",
  origin: [119169.73,486224.44],
  groundHeight: 43.445,
  groundSamplePoints: [[2.885,-7.398],[1.652,-7.878],[4.117,-6.918],[3.266,-8.376]],
  groundNapM: 0.455,
  parts: [
  {
    vertices: [
      [4.859,-5.191,-0.55],
      [-0.069,-7.111,-0.55],
      [-4.857,5.176,-0.55],
      [0.082,7.076,-0.55],
      [0.344,6.402,-0.55],
      [-4.559,4.413,-0.55],
      [0.082,7.076,11.921],
      [-4.857,5.176,11.771],
      [0.344,6.402,13.856],
      [-4.559,4.413,13.963],
      [-0.069,-7.111,14.395],
      [4.859,-5.191,14.291],
    ],
    faces: [
      [2,3,4],
      [5,0,1],
      [5,2,4],
      [0,5,4],
      [2,7,3],
      [6,3,7],
      [3,6,4],
      [8,4,6],
      [7,2,5],
      [5,9,7],
      [9,5,1],
      [1,10,9],
      [11,1,0],
      [1,11,10],
      [4,8,0],
      [11,0,8],
      [6,7,9],
      [9,8,6],
      [9,10,11],
      [11,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.07,-7.1],[4.859,-5.18]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.69,0.72],[3.88,5.56,0.65],[6.57,8.25,0.65],[9.26,10.93,0.65],[11.94,13.62,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.26,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-348-amsterdam",
  name: "Jacob van Lennepkade 348",
  description: "De gevel aan de waterzijde is circa 5,29 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00411/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
