// Prinsengracht 654 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180085",
  origin: [121286.52,486108.22],
  groundHeight: 43.999,
  groundSamplePoints: [[1.879,8.098],[2.816,7.857],[0.943,8.338],[2.141,9.115]],
  groundNapM: 1.009,
  parts: [
  {
    vertices: [
      [0.334,-7.21,-0.55],
      [-3.402,-6.37,-0.55],
      [-0.329,7.285,-0.55],
      [3.416,6.322,-0.55],
      [0.798,-5.17,-0.55],
      [-2.985,-4.517,-0.55],
      [-2.985,-4.517,9.363],
      [-2.985,-4.517,6.628],
      [0.798,-5.17,6.558],
      [0.798,-5.17,9.399],
      [0.334,-7.21,6.688],
      [-0.329,7.285,9.323],
      [3.416,6.322,9.36],
      [-3.402,-6.37,6.746],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [9,7,8],
      [7,9,6],
      [4,8,0],
      [10,0,8],
      [7,2,5],
      [7,6,11],
      [2,7,11],
      [2,11,3],
      [12,3,11],
      [3,12,8],
      [8,4,3],
      [9,8,12],
      [7,5,1],
      [1,13,7],
      [10,1,0],
      [1,10,13],
      [11,6,9],
      [9,12,11],
      [8,7,10],
      [13,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.416,6.309],[-0.329,7.271]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.88,0.72],[4.07,5.86,0.65],[6.87,8.65,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.29,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-654-amsterdam",
  name: "Prinsengracht 654",
  description: "De gevel aan de waterzijde is circa 3,87 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01288/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
