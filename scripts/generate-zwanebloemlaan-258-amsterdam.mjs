// Zwanebloemlaan 258 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012123084",
  origin: [128404.91,485068.16],
  groundHeight: 43.871,
  groundSamplePoints: [[4.519,5.14],[3.538,6.001],[5.5,4.279],[5.212,5.929]],
  groundNapM: 0.881,
  parts: [
  {
    vertices: [
      [1.668,5.844,-0.55],
      [5.591,2.4,-0.55],
      [-1.672,-5.861,-0.55],
      [-5.595,-2.418,-0.55],
      [5.591,2.4,11.651],
      [1.668,5.844,11.651],
      [-1.672,-5.861,11.501],
      [-5.595,-2.418,11.501],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.59,2.404],[1.667,5.847]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.59,0.65],[6.6,8.28,0.65],[9.29,10.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.61,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-258-amsterdam",
  name: "Zwanebloemlaan 258",
  description: "De gevel aan de waterzijde is circa 5,22 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00953/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
