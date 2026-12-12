// Marnixstraat 271 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174915",
  origin: [120267.59,487584.01],
  groundHeight: 43.691,
  groundSamplePoints: [[6.883,-2.725],[6.404,-3.94],[7.361,-1.51],[7.859,-3.11]],
  groundNapM: 0.701,
  parts: [
  {
    vertices: [
      [4.673,-4.669,-0.55],
      [-6.592,-0.204,-0.55],
      [-4.668,4.653,-0.55],
      [6.589,0.19,-0.55],
      [4.763,-4.442,-0.55],
      [-5.579,2.354,-0.55],
      [6.437,0.251,-0.55],
      [6.437,0.251,13.561],
      [-4.668,4.653,13.493],
      [6.589,0.19,13.395],
      [-5.579,2.354,16.066],
      [4.763,-4.442,13.445],
      [4.763,-4.442,13.368],
      [4.693,-4.415,13.444],
      [-6.592,-0.204,13.196],
      [4.673,-4.669,13.19],
      [3.215,-1.102,16.09],
    ],
    faces: [
      [4,0,1],
      [6,5,2],
      [4,6,3],
      [5,4,1],
      [6,4,5],
      [2,8,6],
      [7,6,8],
      [6,7,9],
      [9,3,6],
      [8,2,5],
      [5,10,8],
      [12,13,11],
      [3,9,12],
      [12,4,3],
      [14,5,1],
      [5,14,10],
      [15,1,0],
      [1,15,14],
      [12,11,15],
      [0,4,15],
      [12,15,4],
      [8,10,16],
      [16,7,8],
      [12,9,13],
      [16,13,7],
      [7,13,9],
      [10,14,16],
      [13,16,15],
      [15,11,13],
      [14,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.669,-4.66],[6.584,0.2]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.08,0.72],[4.6,6.79,0.58],[7.69,9.87,0.58],[10.77,12.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.88,
    sill: true,
    ledge: 4.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "marnixstraat-271-amsterdam",
  name: "Marnixstraat 271",
  description: "De gevel aan de waterzijde is circa 5,22 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20241217_0841_Track14_Sphere_00007/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
