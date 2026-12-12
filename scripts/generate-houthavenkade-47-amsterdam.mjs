// Houthavenkade 47 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012243797",
  origin: [120356.46,489792.08],
  groundHeight: 43.652,
  groundSamplePoints: [[4.073,-4.872],[4.983,-4.11],[3.162,-5.634],[4.747,-5.678]],
  groundNapM: 0.662,
  parts: [
  {
    vertices: [
      [-5.028,2.322,-0.55],
      [-1.383,5.371,-0.55],
      [4.9,-2.158,-0.55],
      [1.337,-5.302,-0.55],
      [-4.409,1.581,-0.55],
      [-0.974,4.88,-0.55],
      [3.112,-3.735,-0.55],
      [1.337,-5.302,14.72],
      [3.112,-3.735,17.877],
      [-5.028,2.322,14.473],
      [-4.409,1.581,12.311],
      [-3.153,2.502,16.901],
      [-3.153,2.502,12.086],
      [-4.409,1.581,14.83],
      [-2.62,3.083,17.945],
      [-2.62,3.083,12.319],
      [-1.383,5.371,14.469],
      [4.9,-2.158,14.727],
      [-0.974,4.88,14.753],
      [-0.974,4.88,13.039],
    ],
    faces: [
      [5,0,1],
      [5,2,6],
      [6,3,4],
      [0,5,4],
      [5,6,4],
      [7,3,6],
      [6,8,7],
      [10,0,4],
      [0,10,9],
      [10,13,12],
      [11,12,13],
      [11,15,12],
      [15,11,14],
      [0,9,16],
      [16,1,0],
      [10,4,3],
      [10,7,13],
      [7,10,3],
      [17,6,2],
      [6,17,8],
      [18,19,15],
      [15,14,18],
      [1,16,19],
      [19,5,1],
      [19,18,17],
      [2,5,19],
      [19,17,2],
      [10,15,9],
      [15,10,12],
      [16,15,19],
      [9,15,16],
      [8,14,11],
      [8,13,7],
      [13,8,11],
      [14,8,17],
      [17,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.385,-5.361],[5.028,-2.313]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.91,0.72],[4.1,6.0,0.65],[7.01,8.91,0.65],[9.92,11.83,0.65],[12.84,14.74,0.65]],
    depth: 0.26,
    arch: 0,
    crown: 15.38,
    sill: false,
    ledge: 3.43,
  },
];

await canalBuilding(survey, facades, {
  slug: "houthavenkade-47-amsterdam",
  name: "Houthavenkade 47",
  description: "De gevel aan de waterzijde is circa 4,75 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00886/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
