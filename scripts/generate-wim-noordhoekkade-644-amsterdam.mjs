// Wim Noordhoekkade 644 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244103",
  origin: [129527.82,484511.26],
  groundHeight: 45.508,
  groundSamplePoints: [[5.911,3.48],[6.594,2.316],[5.227,4.644],[6.816,4.012]],
  groundNapM: 2.518,
  parts: [
  {
    vertices: [
      [-3.527,-4.859,-0.55],
      [-3.366,-4.769,-0.55],
      [-5.856,-0.696,-0.55],
      [-5.934,-0.745,-0.55],
      [-6.103,-0.458,-0.55],
      [3.38,5.125,-0.55],
      [6.114,0.47,-0.55],
      [-3.375,-5.117,-0.55],
      [-5.856,-0.696,8.902],
      [-3.366,-4.769,8.897],
      [-6.103,-0.458,8.901],
      [-5.934,-0.745,8.901],
      [-3.375,-5.117,8.894],
      [6.114,0.47,9.046],
      [3.38,5.125,9.053],
      [-3.527,-4.859,8.894],
    ],
    faces: [
      [2,3,4],
      [1,5,6],
      [1,7,0],
      [5,2,4],
      [7,1,6],
      [5,1,2],
      [9,2,1],
      [2,9,8],
      [10,4,3],
      [3,11,10],
      [11,3,2],
      [2,8,11],
      [12,7,6],
      [6,13,12],
      [4,10,5],
      [14,5,10],
      [5,14,13],
      [13,6,5],
      [15,0,7],
      [7,12,15],
      [0,15,1],
      [9,1,15],
      [10,11,8],
      [13,14,9],
      [15,12,9],
      [10,8,14],
      [13,9,12],
      [8,9,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.113,0.469],[3.38,5.124]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,3.07,0.72],[3.99,5.67,0.65],[6.96,8.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.0,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-644-amsterdam",
  name: "Wim Noordhoekkade 644",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02513/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
