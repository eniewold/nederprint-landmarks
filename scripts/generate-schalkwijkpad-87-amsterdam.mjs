// Schalkwijkpad 87 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065245",
  origin: [127181.98,478543.6],
  groundHeight: 41.616,
  groundSamplePoints: [[0.356,6.617],[-0.767,6.676],[1.48,6.557],[0.412,7.665]],
  groundNapM: -1.374,
  parts: [
  {
    vertices: [
      [-1.961,5.389,-0.55],
      [2.532,5.149,-0.55],
      [1.971,-5.379,-0.55],
      [-2.523,-5.145,-0.55],
      [1.643,-5.362,-0.55],
      [-2.442,-3.629,-0.55],
      [-1.961,5.389,11.399],
      [-2.442,-3.629,8.567],
      [-2.442,-3.629,11.389],
      [1.705,-4.002,8.6],
      [1.705,-4.002,11.394],
      [-2.523,-5.145,8.399],
      [1.971,-5.379,11.393],
      [2.532,5.149,11.404],
      [1.643,-5.362,8.449],
      [1.643,-5.362,11.393],
    ],
    faces: [
      [5,4,3],
      [5,0,1],
      [4,1,2],
      [4,5,1],
      [7,0,5],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,5,3],
      [5,11,7],
      [1,13,12],
      [12,2,1],
      [0,6,1],
      [13,1,6],
      [11,3,4],
      [4,14,11],
      [15,9,14],
      [9,15,10],
      [14,4,2],
      [14,12,15],
      [12,14,2],
      [7,11,9],
      [14,9,11],
      [6,8,10],
      [15,12,10],
      [13,6,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.531,5.149],[-1.962,5.388]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.46,0.65],[6.47,8.09,0.65],[9.1,10.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.36,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "schalkwijkpad-87-amsterdam",
  name: "Schalkwijkpad 87",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_01022/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
