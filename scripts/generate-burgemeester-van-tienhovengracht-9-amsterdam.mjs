// Burgemeester Van Tienhovengracht 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012136120",
  origin: [117225.84,487769.7],
  groundHeight: 43.399,
  groundSamplePoints: [[1.447,5.386],[0.257,5.7],[2.636,5.073],[1.714,6.402]],
  groundNapM: 0.409,
  parts: [
  {
    vertices: [
      [-1.515,-3.8,-0.55],
      [-1.632,-4.246,-0.55],
      [-3.179,-3.838,-0.55],
      [-3.062,-3.394,-0.55],
      [-3.391,-3.307,-0.55],
      [-1.275,4.718,-0.55],
      [3.481,3.464,-0.55],
      [1.367,-4.561,-0.55],
      [2.448,-0.456,-0.55],
      [-2.31,0.794,-0.55],
      [-1.632,-4.246,5.463],
      [-1.515,-3.8,5.711],
      [-2.31,0.794,8.002],
      [-3.391,-3.307,5.712],
      [-1.275,4.718,5.778],
      [-3.062,-3.394,5.712],
      [-3.179,-3.838,5.463],
      [3.481,3.464,5.78],
      [2.448,-0.456,8.002],
      [1.367,-4.561,5.71],
    ],
    faces: [
      [8,7,0],
      [0,1,2],
      [3,4,9],
      [8,5,6],
      [9,0,3],
      [0,2,3],
      [5,8,9],
      [0,9,8],
      [0,11,10],
      [10,1,0],
      [13,9,4],
      [9,13,12],
      [14,5,9],
      [9,12,14],
      [16,3,2],
      [3,16,15],
      [16,2,1],
      [1,10,16],
      [5,14,6],
      [17,6,14],
      [13,4,3],
      [3,15,13],
      [6,17,8],
      [18,8,17],
      [19,0,7],
      [0,19,11],
      [8,18,19],
      [19,7,8],
      [14,12,18],
      [18,17,14],
      [16,10,11],
      [12,13,15],
      [19,18,11],
      [15,16,11],
      [12,11,18],
      [12,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.481,3.454],[-1.276,4.708]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.03,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-tienhovengracht-9-amsterdam",
  name: "Burgemeester Van Tienhovengracht 9",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00898/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
