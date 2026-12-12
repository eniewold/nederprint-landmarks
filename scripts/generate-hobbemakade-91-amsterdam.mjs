// Hobbemakade 91 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140844",
  origin: [120831.0,484992.23],
  groundHeight: 44.083,
  groundSamplePoints: [[6.155,-2.013],[6.168,-0.238],[6.141,-3.788],[6.163,0.967]],
  groundNapM: 1.093,
  parts: [
  {
    vertices: [
      [4.833,1.534,-0.55],
      [4.779,-5.568,-0.55],
      [-5.501,-5.384,-0.55],
      [-5.514,-3.993,-0.55],
      [-4.548,-3.687,-0.55],
      [-4.496,1.153,-0.55],
      [-5.488,1.106,-0.55],
      [-5.47,5.235,-0.55],
      [5.611,5.086,-0.55],
      [5.59,2.286,-0.55],
      [-5.47,5.235,15.806],
      [-5.488,1.106,15.823],
      [-4.496,1.153,15.82],
      [4.779,-5.568,15.826],
      [4.833,1.534,15.796],
      [5.611,5.086,15.78],
      [-4.548,-3.687,15.841],
      [-5.514,-3.993,15.844],
      [-5.501,-5.384,15.85],
      [5.59,2.286,15.791],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [0,8,9],
      [1,4,0],
      [0,7,8],
      [5,0,4],
      [7,0,5],
      [10,7,6],
      [6,11,10],
      [12,6,5],
      [6,12,11],
      [0,14,1],
      [13,1,14],
      [7,10,15],
      [15,8,7],
      [12,5,4],
      [4,16,12],
      [3,17,16],
      [16,4,3],
      [13,2,1],
      [2,13,18],
      [17,3,2],
      [2,18,17],
      [19,0,9],
      [0,19,14],
      [8,15,9],
      [19,9,15],
      [18,13,16],
      [16,17,18],
      [10,11,12],
      [19,15,14],
      [14,16,13],
      [15,10,14],
      [16,14,12],
      [12,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.778,-5.513],[4.859,5.067]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.99,0.72],[4.18,6.15,0.65],[7.16,9.14,0.65],[10.15,12.12,0.65],[13.13,15.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.75,
    sill: false,
    ledge: 3.51,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-91-amsterdam",
  name: "Hobbemakade 91",
  description: "De gevel aan de waterzijde is circa 10,58 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_09-44-59_02256/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
