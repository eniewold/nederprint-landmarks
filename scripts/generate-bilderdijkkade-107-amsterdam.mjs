// Bilderdijkkade 107 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166670",
  origin: [119915.25,486548.59],
  groundHeight: 44.048,
  groundSamplePoints: [[-4.498,-1.931],[-3.903,-3.363],[-5.093,-0.499],[-5.468,-2.334]],
  groundNapM: 1.058,
  parts: [
  {
    vertices: [
      [-4.441,1.463,-0.55],
      [2.011,4.277,-0.55],
      [4.496,-1.403,-0.55],
      [-2.06,-4.265,-0.55],
      [-1.455,2.765,-0.55],
      [0.84,-2.999,-0.55],
      [2.011,4.277,12.737],
      [-1.455,2.765,15.992],
      [4.496,-1.403,12.589],
      [-4.441,1.463,13.148],
      [-2.06,-4.265,13.261],
      [0.84,-2.999,16.023],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [4,7,6],
      [6,1,4],
      [1,6,8],
      [8,2,1],
      [0,9,4],
      [7,4,9],
      [9,0,3],
      [3,10,9],
      [10,3,5],
      [5,11,10],
      [8,5,2],
      [5,8,11],
      [7,9,11],
      [10,11,9],
      [6,7,8],
      [11,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.442,1.451],[-2.061,-4.276]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.81,3.99,0.72],[4.61,6.73,0.58],[7.55,9.67,0.58],[11.11,13.23,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.59,
    sill: true,
    ledge: 4.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "bilderdijkkade-107-amsterdam",
  name: "Bilderdijkkade 107",
  description: "De gevel aan de waterzijde is circa 6,2 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-46-40_01677/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
