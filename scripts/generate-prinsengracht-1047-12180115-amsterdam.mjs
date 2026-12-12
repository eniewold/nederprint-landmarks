// Prinsengracht 1047 · pand 180115 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180115",
  origin: [121520.34,486109.51],
  groundHeight: 44.08,
  groundSamplePoints: [[-0.535,-2.974],[0.167,-3.127],[-1.238,-2.822],[-0.758,-4.0]],
  groundNapM: 1.09,
  parts: [
  {
    vertices: [
      [1.155,-1.947,-0.55],
      [-1.655,-1.336,-0.55],
      [-0.844,2.205,-0.55],
      [1.47,1.304,-0.55],
      [0.267,1.773,-0.55],
      [-0.163,-1.66,-0.55],
      [1.47,1.304,11.789],
      [0.267,1.773,13.8],
      [0.267,1.773,14.037],
      [0.149,1.303,13.966],
      [-0.844,2.205,11.883],
      [-1.655,-1.336,11.492],
      [1.155,-1.947,12.118],
      [-0.163,-1.66,14.307],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [5,1,4],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,9,7],
      [11,2,1],
      [2,11,10],
      [3,6,0],
      [12,0,6],
      [12,5,0],
      [5,12,13],
      [2,10,4],
      [7,4,10],
      [8,7,10],
      [11,1,5],
      [5,13,11],
      [9,8,10],
      [9,11,13],
      [11,9,10],
      [6,7,9],
      [13,12,9],
      [6,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.654,-1.35],[1.156,-1.96]],
    margin: 0.23,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.48,0.72],[4.56,6.51,0.58],[7.41,9.35,0.58],[10.25,12.2,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 12.84,
    sill: true,
    ledge: 4.0,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-1047-12180115-amsterdam",
  name: "Prinsengracht 1047 · pand 180115",
  description: "De gevel aan de waterzijde is circa 2,88 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01521/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
