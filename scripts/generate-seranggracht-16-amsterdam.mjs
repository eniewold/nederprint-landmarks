// Seranggracht 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012071969",
  origin: [124044.42,487867.82],
  groundHeight: 43.354,
  groundSamplePoints: [[6.672,-1.946],[6.991,-0.852],[6.352,-3.041],[7.68,-2.241]],
  groundNapM: 0.364,
  parts: [
  {
    vertices: [
      [4.737,-3.757,-0.55],
      [-6.02,-0.616,-0.55],
      [-4.743,3.762,-0.55],
      [6.016,0.621,-0.55],
      [-2.461,-1.655,-0.55],
      [-0.982,2.665,-0.55],
      [-0.982,2.665,12.949],
      [-4.743,3.762,13.026],
      [6.016,0.621,15.883],
      [-0.982,2.665,15.97],
      [-6.02,-0.616,13.027],
      [-2.461,-1.655,12.954],
      [4.737,-3.757,15.913],
      [-2.461,-1.655,16.002],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [7,2,1],
      [1,10,7],
      [11,1,4],
      [1,11,10],
      [3,8,0],
      [12,0,8],
      [11,4,0],
      [11,12,13],
      [12,11,0],
      [9,6,11],
      [11,13,9],
      [7,10,11],
      [11,6,7],
      [12,8,9],
      [9,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.737,-3.757],[6.015,0.621]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,6.19,0.65],[7.2,9.2,0.65],[10.21,12.21,0.65],[13.22,15.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.86,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "seranggracht-16-amsterdam",
  name: "Seranggracht 16",
  description: "De gevel aan de waterzijde is circa 4,56 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_08-26-12_02815/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
