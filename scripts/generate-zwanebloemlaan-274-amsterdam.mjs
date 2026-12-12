// Zwanebloemlaan 274 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090668",
  origin: [128437.15,485039.84],
  groundHeight: 43.833,
  groundSamplePoints: [[4.526,5.148],[5.484,4.307],[3.568,5.989],[5.219,5.937]],
  groundNapM: 0.843,
  parts: [
  {
    vertices: [
      [1.72,5.813,-0.55],
      [5.553,2.447,-0.55],
      [-1.71,-5.815,-0.55],
      [-5.542,-2.449,-0.55],
      [2.411,-1.126,-0.55],
      [-2.603,0.895,-0.55],
      [-1.119,-0.448,8.703],
      [-1.119,-0.448,6.064],
      [1.487,1.12,6.044],
      [1.487,1.12,8.727],
      [-2.603,0.895,8.69],
      [-2.603,0.895,6.077],
      [-5.542,-2.449,6.099],
      [1.72,5.813,8.73],
      [5.553,2.447,8.765],
      [-1.71,-5.815,6.066],
      [2.411,-1.126,8.736],
      [2.411,-1.126,6.035],
    ],
    faces: [
      [5,2,3],
      [4,5,0],
      [0,1,4],
      [2,5,4],
      [6,7,8],
      [8,9,6],
      [7,10,11],
      [10,7,6],
      [11,5,3],
      [3,12,11],
      [11,0,5],
      [11,10,13],
      [0,11,13],
      [0,13,1],
      [14,1,13],
      [15,3,2],
      [3,15,12],
      [1,14,17],
      [17,4,1],
      [16,17,14],
      [9,8,17],
      [17,16,9],
      [4,17,2],
      [15,2,17],
      [10,6,9],
      [14,13,9],
      [9,16,14],
      [10,9,13],
      [11,12,7],
      [17,8,7],
      [15,7,12],
      [15,17,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.552,2.451],[1.719,5.816]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.46,0.65],[6.47,8.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.7,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-274-amsterdam",
  name: "Zwanebloemlaan 274",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00962/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
