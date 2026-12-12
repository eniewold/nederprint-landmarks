// Admiralengracht 223 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012117400",
  origin: [118821.52,487180.22],
  groundHeight: 44.385,
  groundSamplePoints: [[6.634,1.246],[6.91,-0.228],[6.358,2.721],[7.666,1.44]],
  groundNapM: 1.395,
  parts: [
  {
    vertices: [
      [-5.86,1.953,-0.55],
      [4.756,3.941,-0.55],
      [5.859,-1.959,-0.55],
      [-4.755,-3.946,-0.55],
      [0.539,-2.954,-0.55],
      [-1.56,-3.347,-0.55],
      [4.756,3.941,12.948],
      [-5.86,1.953,12.853],
      [-4.755,-3.946,12.934],
      [-1.56,-3.347,12.963],
      [-2.023,-1.271,13.354],
      [-2.023,-1.271,12.933],
      [-1.56,-3.347,13.398],
      [5.859,-1.959,13.029],
      [0.539,-2.954,13.813],
      [0.539,-2.954,12.981],
      [0.154,-0.541,12.949],
      [0.154,-0.541,13.792],
      [-1.837,-0.907,13.398],
      [-1.837,-0.907,12.931],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [4,5,0],
      [1,4,0],
      [0,7,1],
      [6,1,7],
      [8,3,5],
      [5,9,8],
      [10,11,9],
      [9,12,10],
      [1,6,2],
      [13,2,6],
      [7,0,3],
      [3,8,7],
      [16,17,15],
      [14,15,17],
      [15,4,2],
      [2,13,15],
      [9,5,4],
      [15,14,12],
      [15,9,4],
      [9,15,12],
      [10,19,11],
      [19,10,18],
      [19,18,16],
      [17,16,18],
      [12,14,10],
      [18,10,17],
      [14,17,10],
      [8,9,11],
      [13,6,16],
      [16,15,13],
      [8,11,7],
      [7,16,6],
      [19,7,11],
      [19,16,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.859,-1.951],[4.755,3.947]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.25,0.65],[7.26,9.26,0.65],[10.27,12.28,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.92,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-223-amsterdam",
  name: "Admiralengracht 223",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00351/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
