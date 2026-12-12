// Muntplein 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175219",
  origin: [121320.11,486703.84],
  groundHeight: 44.06,
  groundSamplePoints: [[2.067,-3.316],[0.335,-4.463],[2.647,-4.191],[4.378,-3.043]],
  groundNapM: 1.07,
  parts: [
  {
    vertices: [
      [-2.141,-4.481,-0.55],
      [-4.766,-0.306,-0.55],
      [1.954,4.613,-0.55],
      [4.785,0.11,-0.55],
      [-1.93,-4.362,-0.55],
      [-3.116,-2.931,-0.55],
      [-4.306,0.03,-0.55],
      [3.828,1.633,-0.55],
      [4.785,0.11,12.951],
      [3.828,1.633,14.594],
      [-2.511,-2.534,19.263],
      [-2.511,-2.534,14.687],
      [-4.306,0.03,14.746],
      [-4.306,0.03,15.319],
      [-1.93,-4.362,13.002],
      [-2.141,-4.481,13.021],
      [-3.116,-2.931,14.696],
      [-4.766,-0.306,15.319],
      [-3.116,-2.931,15.437],
      [1.954,4.613,14.659],
    ],
    faces: [
      [7,3,4],
      [4,0,5],
      [5,1,6],
      [6,2,7],
      [7,4,5],
      [5,6,7],
      [7,9,8],
      [8,3,7],
      [12,13,10],
      [10,11,12],
      [8,4,3],
      [4,8,14],
      [14,0,4],
      [0,14,15],
      [15,5,0],
      [5,15,16],
      [16,1,5],
      [16,18,17],
      [1,16,17],
      [2,19,9],
      [9,7,2],
      [10,16,11],
      [16,10,18],
      [6,12,19],
      [19,2,6],
      [1,17,12],
      [12,6,1],
      [13,12,17],
      [8,9,11],
      [15,14,16],
      [11,16,14],
      [8,11,14],
      [11,9,12],
      [19,12,9],
      [18,10,17],
      [13,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.142,-4.486],[4.783,0.105]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.66,0.72],[4.74,6.81,0.58],[7.71,9.79,0.58],[10.69,12.77,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 13.41,
    sill: true,
    ledge: 4.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "muntplein-8-amsterdam",
  name: "Muntplein 8",
  description: "De gevel aan de waterzijde is circa 8,31 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01580/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
