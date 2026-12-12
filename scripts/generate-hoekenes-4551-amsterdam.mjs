// Hoekenes 45–51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012113663",
  origin: [114999.19,485787.2],
  groundHeight: 42.551,
  groundSamplePoints: [[-9.742,6.121],[-8.202,17.377]],
  groundNapM: -0.439,
  parts: [
  {
    vertices: [
      [-10.182,15.323,-0.55],
      [-0.636,18.331,-0.55],
      [10.26,-15.535,-0.55],
      [9.933,-15.639,-0.55],
      [9.853,-15.391,-0.55],
      [0.974,-18.247,-0.55],
      [1.054,-18.497,-0.55],
      [0.721,-18.604,-0.55],
      [-0.636,18.331,14.566],
      [-10.182,15.323,14.66],
      [0.721,-18.604,14.655],
      [1.054,-18.497,14.652],
      [0.974,-18.247,14.652],
      [9.853,-15.391,14.565],
      [9.933,-15.639,14.565],
      [10.26,-15.535,14.561],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [5,1,4],
      [5,7,0],
      [1,5,0],
      [0,9,8],
      [8,1,0],
      [11,7,6],
      [7,11,10],
      [5,12,11],
      [11,6,5],
      [13,5,4],
      [5,13,12],
      [10,0,7],
      [0,10,9],
      [13,4,3],
      [3,14,13],
      [15,3,2],
      [3,15,14],
      [1,8,15],
      [15,2,1],
      [13,14,15],
      [10,11,12],
      [8,9,12],
      [13,15,8],
      [10,12,9],
      [12,13,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-10.183,15.337],[0.72,-18.59]],
    margin: 0.24,
    bays: 12,
    entrance: 6,
    storeys: [[0.53,2.76,0.72],[3.95,5.7,0.65],[6.71,8.46,0.65],[9.47,11.21,0.65],[12.22,13.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.61,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "hoekenes-4551-amsterdam",
  name: "Hoekenes 45–51",
  description: "De gevel aan de waterzijde is circa 35,64 m breed met een uitstekende daklijst. Het model heeft 12 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00714/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
