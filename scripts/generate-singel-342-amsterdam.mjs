// Singel 342 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176323",
  origin: [120977.85,487063.56],
  groundHeight: 44.051,
  groundSamplePoints: [[9.915,-1.261],[10.127,0.262],[9.703,-2.783],[10.955,-1.405]],
  groundNapM: 1.061,
  parts: [
  {
    vertices: [
      [-8.056,3.948,-0.55],
      [-8.028,4.144,-0.55],
      [9.002,1.985,-0.55],
      [8.155,-4.103,-0.55],
      [-8.931,-1.998,-0.55],
      [-8.176,3.964,-0.55],
      [-8.931,-1.998,14.134],
      [8.155,-4.103,14.19],
      [-8.176,3.964,14.133],
      [-8.056,3.948,14.133],
      [9.002,1.985,14.189],
      [-8.028,4.144,14.133],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [4,5,0],
      [3,0,2],
      [6,4,3],
      [3,7,6],
      [8,5,4],
      [4,6,8],
      [5,8,9],
      [9,0,5],
      [2,10,3],
      [7,3,10],
      [1,11,2],
      [10,2,11],
      [11,1,0],
      [0,9,11],
      [7,10,9],
      [8,6,9],
      [11,9,10],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.154,-4.119],[9.002,1.97]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.51,0.65],[6.52,8.18,0.65],[9.19,10.84,0.65],[11.85,13.51,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.15,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-342-amsterdam",
  name: "Singel 342",
  description: "De gevel aan de waterzijde is circa 6,15 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_01566/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
