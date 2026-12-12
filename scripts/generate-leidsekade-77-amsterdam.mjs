// Leidsekade 77 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168513",
  origin: [120445.32,486446.42],
  groundHeight: 44.306,
  groundSamplePoints: [[-4.266,6.374],[-5.461,4.76],[-3.071,7.988],[-5.11,6.999]],
  groundNapM: 1.316,
  parts: [
  {
    vertices: [
      [-5.571,2.339,-0.55],
      [-5.461,2.527,-0.55],
      [-0.791,8.796,-0.55],
      [6.235,-4.427,-0.55],
      [4.028,-5.599,-0.55],
      [3.793,-5.158,-0.55],
      [-0.401,-7.388,-0.55],
      [-5.461,2.527,15.797],
      [-5.571,2.339,15.795],
      [-0.401,-7.388,15.372],
      [3.793,-5.158,15.331],
      [-0.791,8.796,15.864],
      [4.028,-5.599,15.312],
      [6.235,-4.427,15.29],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [5,6,0],
      [3,5,2],
      [1,5,0],
      [8,1,0],
      [1,8,7],
      [9,0,6],
      [0,9,8],
      [10,6,5],
      [6,10,9],
      [7,2,1],
      [2,7,11],
      [12,5,4],
      [5,12,10],
      [13,4,3],
      [4,13,12],
      [2,11,13],
      [13,3,2],
      [10,12,13],
      [8,9,10],
      [11,7,10],
      [10,13,11],
      [8,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.791,8.799],[-5.571,2.342]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.43,0.72],[4.51,6.49,0.58],[7.39,9.36,0.58],[10.26,12.24,0.58],[13.14,15.12,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.76,
    sill: true,
    ledge: 3.95,
  },
];

await canalBuilding(survey, facades, {
  slug: "leidsekade-77-amsterdam",
  name: "Leidsekade 77",
  description: "De gevel aan de waterzijde is circa 8,03 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_10-58-37_00017/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
