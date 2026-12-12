// Leeuwenwerf 46 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181437",
  origin: [123306.02,487364.1],
  groundHeight: 44.159,
  groundSamplePoints: [[4.87,-4.769],[3.467,-6.234],[6.273,-3.305],[5.628,-5.496]],
  groundNapM: 1.169,
  parts: [
  {
    vertices: [
      [1.09,-6.754,-0.55],
      [-6.785,1.021,-0.55],
      [-6.723,1.085,-0.55],
      [-6.632,0.994,-0.55],
      [-1.012,6.701,-0.55],
      [6.702,-0.897,-0.55],
      [1.082,-6.592,-0.55],
      [1.166,-6.675,-0.55],
      [-6.632,0.994,14.2],
      [-6.723,1.085,14.2],
      [-6.785,1.021,14.2],
      [-1.012,6.701,14.203],
      [1.09,-6.754,14.194],
      [1.166,-6.675,14.194],
      [1.082,-6.592,14.195],
      [6.702,-0.897,14.197],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [1,3,0],
      [4,6,3],
      [6,0,3],
      [2,9,8],
      [8,3,2],
      [8,4,3],
      [4,8,11],
      [12,1,0],
      [1,12,10],
      [9,2,1],
      [1,10,9],
      [7,13,12],
      [12,0,7],
      [6,14,13],
      [13,7,6],
      [5,15,14],
      [14,6,5],
      [4,11,15],
      [15,5,4],
      [12,13,14],
      [9,10,8],
      [15,11,14],
      [12,8,10],
      [8,14,11],
      [8,12,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.089,-6.764],[6.701,-0.907]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.51,0.65],[6.52,8.18,0.65],[9.19,10.85,0.65],[11.86,13.52,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.16,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "leeuwenwerf-46-amsterdam",
  name: "Leeuwenwerf 46",
  description: "De gevel aan de waterzijde is circa 8,11 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_07-14-50_01805/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
