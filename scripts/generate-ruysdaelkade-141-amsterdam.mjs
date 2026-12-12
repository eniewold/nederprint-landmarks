// Ruysdaelkade 141 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159143",
  origin: [120939.85,485216.04],
  groundHeight: 43.509,
  groundSamplePoints: [[-8.129,-0.991],[-8.089,0.07],[-8.168,-2.052],[-9.178,-0.952]],
  groundNapM: 0.519,
  parts: [
  {
    vertices: [
      [-6.7,1.066,-0.55],
      [4.654,3.204,-0.55],
      [5.047,1.037,-0.55],
      [7.765,1.481,-0.55],
      [8.183,-0.734,-0.55],
      [-6.859,-3.177,-0.55],
      [4.885,1.935,-0.55],
      [4.658,-1.306,-0.55],
      [4.885,1.935,15.945],
      [4.885,1.935,13.511],
      [4.654,3.204,15.93],
      [4.183,1.801,15.967],
      [4.183,1.801,13.557],
      [4.658,-1.306,16.006],
      [4.658,-1.306,13.66],
      [-6.7,1.066,16.275],
      [-6.859,-3.177,16.351],
      [8.183,-0.734,13.434],
      [7.765,1.481,13.365],
      [5.047,1.037,13.539],
    ],
    faces: [
      [7,6,2],
      [2,3,4],
      [7,5,0],
      [6,0,1],
      [2,4,7],
      [6,7,0],
      [1,10,9],
      [9,6,1],
      [8,9,10],
      [8,12,9],
      [12,8,11],
      [12,11,14],
      [13,14,11],
      [0,15,10],
      [10,1,0],
      [15,0,5],
      [5,16,15],
      [17,7,4],
      [7,17,14],
      [3,18,4],
      [17,4,18],
      [2,19,18],
      [18,3,2],
      [6,9,2],
      [19,2,9],
      [14,5,7],
      [14,13,16],
      [5,14,16],
      [17,18,19],
      [9,12,19],
      [14,17,19],
      [14,19,12],
      [10,15,11],
      [11,8,10],
      [16,13,15],
      [11,15,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.7,1.08],[-6.859,-3.163]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.83,0.72],[4.91,6.98,0.58],[7.88,9.95,0.58],[10.85,12.92,0.58],[13.82,15.88,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.24,
    sill: true,
    ledge: 4.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-141-amsterdam",
  name: "Ruysdaelkade 141",
  description: "De gevel aan de waterzijde is circa 4,25 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00451/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
