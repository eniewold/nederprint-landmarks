// Zwanebloemlaan 8 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012089564",
  origin: [127941.37,485475.18],
  groundHeight: 44.122,
  groundSamplePoints: [[4.518,5.148],[3.56,5.989],[5.477,4.307],[5.211,5.937]],
  groundNapM: 1.132,
  parts: [
  {
    vertices: [
      [5.545,2.447,-0.55],
      [-1.718,-5.814,-0.55],
      [-5.55,-2.45,-0.55],
      [1.711,5.812,-0.55],
      [-1.718,-5.814,8.887],
      [5.545,2.447,9.048],
      [1.711,5.812,9.027],
      [-5.55,-2.45,8.866],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,4],
      [4,1,0],
      [3,6,0],
      [5,0,6],
      [7,2,1],
      [1,4,7],
      [7,3,2],
      [3,7,6],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.545,2.451],[1.711,5.815]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.66,0.65],[6.67,8.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.99,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-8-amsterdam",
  name: "Zwanebloemlaan 8",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00830/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
