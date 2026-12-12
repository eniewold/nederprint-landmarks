// Prinsengracht 283 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174408",
  origin: [120699.11,487454.7],
  groundHeight: 44.598,
  groundSamplePoints: [[-9.997,0.758],[-10.102,-0.754],[-9.892,2.271],[-11.044,0.831]],
  groundNapM: 1.608,
  parts: [
  {
    vertices: [
      [-8.438,3.699,-0.55],
      [8.971,2.358,-0.55],
      [8.618,-3.536,-0.55],
      [-8.769,-2.492,-0.55],
      [-8.758,-2.362,-0.55],
      [-8.858,-2.353,-0.55],
      [8.807,-0.375,-0.55],
      [-8.621,1.064,-0.55],
      [8.971,2.358,12.159],
      [-8.438,3.699,12.291],
      [-8.621,1.064,16.308],
      [8.618,-3.536,11.716],
      [8.807,-0.375,16.32],
      [-8.758,-2.362,11.328],
      [-8.769,-2.492,11.138],
      [-8.858,-2.353,11.33],
    ],
    faces: [
      [7,1,6],
      [4,2,3],
      [4,5,7],
      [1,7,0],
      [2,4,6],
      [4,7,6],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [6,12,11],
      [11,2,6],
      [14,4,3],
      [4,14,13],
      [14,3,2],
      [2,11,14],
      [15,7,5],
      [7,15,10],
      [13,5,4],
      [5,13,15],
      [1,8,6],
      [12,6,8],
      [13,10,15],
      [13,14,11],
      [10,11,12],
      [10,13,11],
      [9,10,12],
      [12,8,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.44,3.69],[-8.86,-2.36]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.51,0.72],[4.59,6.56,0.58],[7.46,9.44,0.58],[10.34,12.31,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.95,
    sill: true,
    ledge: 4.03,
    top: {"center":3.03,"width":4.98,"peak":15.95,"eave":12.8,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-283-amsterdam",
  name: "Prinsengracht 283",
  description: "De gevel aan de waterzijde is circa 6,06 m breed met tuitgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02895/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
