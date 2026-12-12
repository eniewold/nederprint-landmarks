// Stoutenburggracht 28–34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088115",
  origin: [127548.27,478575.03],
  groundHeight: 41.935,
  groundSamplePoints: [[0.135,7.22],[-3.977,7.221],[4.248,7.218],[0.136,8.27]],
  groundNapM: -1.055,
  parts: [
  {
    vertices: [
      [8.355,-5.859,-0.55],
      [-8.371,-5.851,-0.55],
      [-8.366,5.274,-0.55],
      [-8.09,5.274,-0.55],
      [-8.09,5.874,-0.55],
      [8.361,5.868,-0.55],
      [-8.09,5.274,11.239],
      [-8.366,5.274,11.24],
      [-8.09,5.874,11.239],
      [-8.371,-5.851,11.238],
      [8.355,-5.859,11.223],
      [8.361,5.868,11.225],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,6],
      [6,3,2],
      [3,8,4],
      [8,3,6],
      [10,1,0],
      [1,10,9],
      [9,2,1],
      [2,9,7],
      [5,11,10],
      [10,0,5],
      [4,8,11],
      [11,5,4],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.36,5.867],[-8.09,5.873]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.53,2.61,0.72],[3.8,5.38,0.65],[6.39,7.96,0.65],[8.97,10.55,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.19,
    sill: false,
    ledge: 3.13,
  },
];

await canalBuilding(survey, facades, {
  slug: "stoutenburggracht-2834-amsterdam",
  name: "Stoutenburggracht 28–34",
  description: "De gevel aan de waterzijde is circa 16,45 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_07-40-24_00504/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
