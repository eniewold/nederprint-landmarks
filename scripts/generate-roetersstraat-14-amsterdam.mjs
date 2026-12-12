// Roetersstraat 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181278",
  origin: [122525.39,486274.78],
  groundHeight: 44.401,
  groundSamplePoints: [[6.557,-0.887],[6.795,0.55],[6.32,-2.324],[7.593,-1.058]],
  groundNapM: 1.411,
  parts: [
  {
    vertices: [
      [4.746,-3.539,-0.55],
      [-8.086,-1.177,-0.55],
      [-5.703,1.384,-0.55],
      [-2.957,0.879,-0.55],
      [-2.44,3.677,-0.55],
      [5.795,2.192,-0.55],
      [4.749,2.38,-0.55],
      [5.629,1.281,-0.55],
      [-2.957,0.879,17.18],
      [-5.703,1.384,17.206],
      [-2.44,3.677,17.229],
      [-8.086,-1.177,17.173],
      [4.746,-3.539,17.051],
      [4.749,2.38,17.16],
      [5.629,1.281,14.971],
      [5.629,1.281,17.136],
      [5.07,0.956,16.059],
      [5.07,0.956,17.133],
      [4.598,1.231,17.141],
      [5.795,2.192,14.888],
    ],
    faces: [
      [3,1,2],
      [3,4,6],
      [6,5,7],
      [1,3,0],
      [0,6,7],
      [6,0,3],
      [2,9,8],
      [8,3,2],
      [8,4,3],
      [4,8,10],
      [12,1,0],
      [1,12,11],
      [11,2,1],
      [2,11,9],
      [4,10,13],
      [13,6,4],
      [14,15,12],
      [0,7,14],
      [14,12,0],
      [16,17,15],
      [15,14,16],
      [16,18,17],
      [5,19,7],
      [14,7,19],
      [6,13,19],
      [19,5,6],
      [12,15,17],
      [9,11,8],
      [13,10,18],
      [12,17,18],
      [12,8,11],
      [8,18,10],
      [8,12,18],
      [16,14,19],
      [13,18,16],
      [16,19,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.75,-3.541],[5.701,2.208]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.55,0.72],[4.63,6.7,0.58],[7.6,9.67,0.58],[10.57,12.64,0.58],[13.54,15.61,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 16.25,
    sill: true,
    ledge: 4.07,
  },
];

await canalBuilding(survey, facades, {
  slug: "roetersstraat-14-amsterdam",
  name: "Roetersstraat 14",
  description: "De gevel aan de waterzijde is circa 5,83 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02624/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
