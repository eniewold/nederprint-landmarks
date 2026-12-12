// Admiralengracht 142 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012146926",
  origin: [118928.21,486983.99],
  groundHeight: 43.575,
  groundSamplePoints: [[-6.3,-1.141],[-6.015,-2.741],[-6.586,0.458],[-7.334,-1.326]],
  groundNapM: 0.585,
  parts: [
  {
    vertices: [
      [-5.542,2.287,-0.55],
      [4.397,4.088,-0.55],
      [5.556,-2.309,-0.55],
      [-4.4,-4.11,-0.55],
      [0.953,-3.141,-0.55],
      [0.202,3.328,-0.55],
      [0.202,3.328,14.601],
      [0.202,3.328,12.436],
      [-5.542,2.287,14.672],
      [4.397,4.088,12.354],
      [0.953,-3.141,14.587],
      [0.953,-3.141,12.398],
      [5.556,-2.309,12.308],
      [-4.4,-4.11,14.654],
    ],
    faces: [
      [4,3,0],
      [5,1,2],
      [5,4,0],
      [4,5,2],
      [0,8,7],
      [7,5,0],
      [6,7,8],
      [5,7,9],
      [9,1,5],
      [7,6,10],
      [10,11,7],
      [1,9,12],
      [12,2,1],
      [13,0,3],
      [0,13,8],
      [11,3,4],
      [11,10,13],
      [3,11,13],
      [12,4,2],
      [4,12,11],
      [6,8,10],
      [13,10,8],
      [9,7,12],
      [11,12,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.542,2.295],[-4.4,-4.103]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.7,0.65],[6.71,8.46,0.65],[9.47,11.22,0.65],[12.23,13.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.61,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-142-amsterdam",
  name: "Admiralengracht 142",
  description: "De gevel aan de waterzijde is circa 6,5 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01230/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
