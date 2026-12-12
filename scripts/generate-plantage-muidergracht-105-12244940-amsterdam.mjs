// Plantage Muidergracht 105 · pand 244940 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244940",
  origin: [122863.14,486350.06],
  groundHeight: 43.547,
  groundSamplePoints: [[-2.627,-4.546],[-1.318,-5.307],[-3.935,-3.786],[-3.154,-5.454]],
  groundNapM: 0.557,
  parts: [
  {
    vertices: [
      [-0.598,4.891,-0.55],
      [4.522,1.869,-0.55],
      [0.667,-4.901,-0.55],
      [-1.471,-3.639,-0.55],
      [-4.568,-1.859,-0.55],
      [1.177,-4.003,-0.55],
      [-4.215,-1.257,-0.55],
      [4.522,1.869,8.843],
      [-0.598,4.891,8.788],
      [-4.215,-1.257,6.392],
      [-4.215,-1.257,8.886],
      [-2.357,-1.964,6.429],
      [-2.357,-1.964,8.9],
      [1.177,-4.003,6.361],
      [1.177,-4.003,8.937],
      [-4.568,-1.859,6.239],
      [-1.471,-3.639,6.181],
      [0.667,-4.901,6.134],
    ],
    faces: [
      [3,1,5],
      [5,2,3],
      [3,4,6],
      [1,3,0],
      [0,3,6],
      [0,8,1],
      [7,1,8],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [10,9,11],
      [11,12,10],
      [14,11,13],
      [11,14,12],
      [15,6,4],
      [6,15,9],
      [17,3,2],
      [3,17,16],
      [16,4,3],
      [4,16,15],
      [1,7,13],
      [13,5,1],
      [14,13,7],
      [5,13,17],
      [17,2,5],
      [8,10,12],
      [14,7,12],
      [8,12,7],
      [9,15,11],
      [13,11,16],
      [16,17,13],
      [16,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.566,-1.858],[0.669,-4.9]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.23,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "plantage-muidergracht-105-12244940-amsterdam",
  name: "Plantage Muidergracht 105 · pand 244940",
  description: "De gevel aan de waterzijde is circa 6,05 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_01668/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
