// Singel 526 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012168342",
  origin: [121237.07,486646.09],
  groundHeight: 43.408,
  groundSamplePoints: [[1.388,6.413],[2.471,6.192],[0.305,6.634],[1.598,7.442]],
  groundNapM: 0.418,
  parts: [
  {
    vertices: [
      [1.013,-5.63,-0.55],
      [-3.272,-4.544,-0.55],
      [-1.046,5.536,-0.55],
      [3.286,4.655,-0.55],
      [1.465,-3.584,-0.55],
      [-2.711,-2.001,-0.55],
      [1.338,5.052,-0.55],
      [-3.272,-4.544,10.096],
      [1.013,-5.63,10.124],
      [-2.711,-2.001,9.362],
      [-2.711,-2.001,10.29],
      [-2.175,-2.204,10.289],
      [-0.51,-2.836,10.285],
      [-0.51,-2.836,13.17],
      [3.286,4.655,9.901],
      [1.338,5.052,13.19],
      [1.465,-3.584,10.28],
      [1.465,-3.584,9.703],
      [1.136,-3.459,10.281],
      [-1.046,5.536,9.219],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [4,6,3],
      [5,4,1],
      [6,4,5],
      [7,1,0],
      [0,8,7],
      [10,11,9],
      [12,13,11],
      [6,15,14],
      [14,3,6],
      [9,5,1],
      [9,7,10],
      [7,9,1],
      [17,18,16],
      [13,12,18],
      [17,16,8],
      [0,4,17],
      [17,8,0],
      [19,2,5],
      [5,9,19],
      [3,14,17],
      [17,4,3],
      [2,19,6],
      [15,6,19],
      [10,7,11],
      [12,11,7],
      [16,18,8],
      [8,12,7],
      [12,8,18],
      [15,13,14],
      [17,14,18],
      [18,14,13],
      [11,19,9],
      [11,13,15],
      [19,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.284,4.649],[-1.047,5.532]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.08,0.72],[3.6,5.06,0.58],[5.96,7.42,0.58],[8.32,9.78,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.7,
    sill: true,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-526-amsterdam",
  name: "Singel 526",
  description: "De gevel aan de waterzijde is circa 4,42 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_01506/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
