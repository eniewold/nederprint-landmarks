// Zwanebloemlaan 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012137591",
  origin: [128021.36,485404.95],
  groundHeight: 43.92,
  groundSamplePoints: [[4.517,5.136],[3.516,6.016],[5.519,4.256],[5.21,5.925]],
  groundNapM: 0.93,
  parts: [
  {
    vertices: [
      [1.624,5.879,-0.55],
      [5.629,2.358,-0.55],
      [-1.621,-5.889,-0.55],
      [-5.629,-2.371,-0.55],
      [-4.779,-1.405,-0.55],
      [-0.773,-4.925,-0.55],
      [1.624,5.879,14.526],
      [-4.779,-1.405,11.446],
      [-4.779,-1.405,14.4],
      [-0.773,-4.925,11.527],
      [-0.773,-4.925,14.42],
      [-5.629,-2.371,11.439],
      [5.629,2.358,14.546],
      [-1.621,-5.889,11.519],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [8,7,9],
      [9,10,8],
      [11,4,3],
      [4,11,7],
      [0,6,1],
      [12,1,6],
      [11,3,2],
      [2,13,11],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.629,2.362],[1.623,5.882]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.73,0.72],[3.92,5.65,0.65],[6.66,8.38,0.65],[9.39,11.11,0.65],[12.12,13.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.49,
    sill: false,
    ledge: 3.25,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-48-amsterdam",
  name: "Zwanebloemlaan 48",
  description: "De gevel aan de waterzijde is circa 5,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00851/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
