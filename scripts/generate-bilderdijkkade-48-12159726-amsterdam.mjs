// Bilderdijkkade 48 · pand 159726 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012159726",
  origin: [119705.53,486886.02],
  groundHeight: 44.595,
  groundSamplePoints: [[6.459,2.698],[6.982,1.456],[5.937,3.941],[7.427,3.105]],
  groundNapM: 1.605,
  parts: [
  {
    vertices: [
      [-6.26,0.439,-0.55],
      [4.172,4.671,-0.55],
      [6.262,-0.299,-0.55],
      [0.751,-2.73,-0.55],
      [-4.119,-4.639,-0.55],
      [5.181,-0.775,-0.55],
      [4.983,2.742,-0.55],
      [-6.26,0.439,16.194],
      [-4.119,-4.639,16.164],
      [0.751,-2.73,16.223],
      [5.181,-0.775,16.279],
      [6.262,-0.299,13.816],
      [4.172,4.671,16.323],
      [4.983,2.742,16.311],
      [4.983,2.742,13.536],
      [4.322,2.386,16.302],
      [4.322,2.386,15.097],
      [3.915,1.903,16.294],
    ],
    faces: [
      [0,3,4],
      [3,0,1],
      [6,2,5],
      [6,3,1],
      [3,6,5],
      [8,0,4],
      [0,8,7],
      [8,4,3],
      [3,9,8],
      [11,5,2],
      [5,11,10],
      [0,7,1],
      [12,1,7],
      [1,12,14],
      [14,6,1],
      [13,14,12],
      [6,14,2],
      [11,2,14],
      [9,3,5],
      [5,10,9],
      [13,16,14],
      [16,13,15],
      [15,17,16],
      [9,10,17],
      [7,8,9],
      [13,12,15],
      [7,9,17],
      [15,12,17],
      [7,17,12],
      [11,14,16],
      [17,10,11],
      [11,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.26,-0.31],[4.17,4.66]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.8,0.72],[3.99,5.78,0.65],[6.79,8.58,0.65],[9.59,11.38,0.65],[12.39,14.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.81,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-48-12159726-amsterdam",
  name: "Bilderdijkkade 48 · pand 159726",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_10-03-10_00934/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
