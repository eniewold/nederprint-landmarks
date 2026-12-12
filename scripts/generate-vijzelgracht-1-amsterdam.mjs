// Vijzelgracht 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179914",
  origin: [121261.74,486118.44],
  groundHeight: 44.691,
  groundSamplePoints: [[0.901,3.904],[3.144,3.383],[-1.342,4.424],[1.138,4.926]],
  groundNapM: 1.701,
  parts: [
  {
    vertices: [
      [-5.062,-1.569,-0.55],
      [-4.435,1.163,-0.55],
      [-3.68,3.594,-0.55],
      [5.082,1.561,-0.55],
      [3.923,-3.591,-0.55],
      [4.494,-1.055,-0.55],
      [-3.68,3.594,10.098],
      [-4.435,1.163,14.33],
      [-5.062,-1.569,9.334],
      [3.923,-3.591,9.667],
      [4.494,-1.055,14.3],
      [5.082,1.561,9.836],
    ],
    faces: [
      [0,5,4],
      [5,0,1],
      [5,2,3],
      [2,5,1],
      [6,2,1],
      [1,7,6],
      [8,0,4],
      [4,9,8],
      [5,10,9],
      [9,4,5],
      [2,6,11],
      [11,3,2],
      [8,1,0],
      [1,8,7],
      [3,11,5],
      [10,5,11],
      [7,8,9],
      [9,10,7],
      [6,7,10],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.082,1.548],[-3.89,3.629]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.37,0.72],[4.56,6.83,0.65],[7.84,10.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.75,
    sill: false,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "vijzelgracht-1-amsterdam",
  name: "Vijzelgracht 1",
  description: "De gevel aan de waterzijde is circa 9,21 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01283/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
