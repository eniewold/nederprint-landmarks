// Ruysdaelkade 153 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157263",
  origin: [120937.03,485170.74],
  groundHeight: 43.689,
  groundSamplePoints: [[-6.713,-1.325],[-6.675,-0.14],[-6.751,-2.509],[-7.762,-1.292]],
  groundNapM: 0.699,
  parts: [
  {
    vertices: [
      [-5.44,-3.753,-0.55],
      [-5.289,0.986,-0.55],
      [5.925,3.702,-0.55],
      [6.371,1.804,-0.55],
      [4.405,1.291,-0.55],
      [4.971,-1.22,-0.55],
      [-5.289,0.986,14.733],
      [-5.44,-3.753,14.948],
      [4.971,-1.22,14.466],
      [5.925,3.702,14.214],
      [6.371,1.804,14.282],
      [4.405,1.291,14.375],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [1,5,0],
      [5,1,4],
      [6,1,0],
      [0,7,6],
      [8,0,5],
      [0,8,7],
      [1,6,9],
      [9,2,1],
      [2,9,3],
      [10,3,9],
      [10,4,3],
      [4,10,11],
      [4,11,5],
      [8,5,11],
      [6,7,8],
      [10,9,11],
      [6,8,11],
      [6,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.288,1.001],[-5.439,-3.737]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.79,0.72],[4.87,7.25,0.58],[8.15,10.53,0.58],[11.43,13.81,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.73,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-153-amsterdam",
  name: "Ruysdaelkade 153",
  description: "De gevel aan de waterzijde is circa 4,74 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00841/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
