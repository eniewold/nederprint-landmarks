// Jacob van Lennepkade 350 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012162676",
  origin: [119164.84,486222.52],
  groundHeight: 43.496,
  groundSamplePoints: [[2.85,-7.398],[1.62,-7.878],[4.081,-6.918],[3.232,-8.376]],
  groundNapM: 0.506,
  parts: [
  {
    vertices: [
      [-4.79,5.242,-0.55],
      [0.033,7.096,-0.55],
      [4.821,-5.191,-0.55],
      [-0.1,-7.113,-0.55],
      [-4.472,4.404,-0.55],
      [0.35,6.284,-0.55],
      [-4.79,5.242,11.718],
      [-4.472,4.404,13.929],
      [-0.1,-7.113,14.252],
      [0.033,7.096,11.783],
      [0.35,6.284,13.936],
      [4.821,-5.191,14.259],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [7,4,3],
      [3,8,7],
      [0,6,1],
      [9,1,6],
      [1,9,5],
      [10,5,9],
      [8,3,2],
      [2,11,8],
      [5,10,2],
      [11,2,10],
      [6,7,9],
      [10,9,7],
      [7,8,11],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.101,-7.101],[4.82,-5.18]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.47,3.31,0.72],[4.28,6.61,0.65],[7.62,9.95,0.65],[10.96,13.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.21,
    sill: false,
    ledge: 3.89,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-350-amsterdam",
  name: "Jacob van Lennepkade 350",
  description: "De gevel aan de waterzijde is circa 5,28 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00412/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
