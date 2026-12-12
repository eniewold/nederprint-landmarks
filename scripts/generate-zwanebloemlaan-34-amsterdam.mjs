// Zwanebloemlaan 34 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061510",
  origin: [127993.01,485429.85],
  groundHeight: 43.88,
  groundSamplePoints: [[4.517,5.147],[3.559,5.988],[5.476,4.306],[5.21,5.936]],
  groundNapM: 0.89,
  parts: [
  {
    vertices: [
      [1.711,5.811,-0.55],
      [5.545,2.446,-0.55],
      [-1.718,-5.815,-0.55],
      [-5.551,-2.452,-0.55],
      [5.545,2.446,8.718],
      [1.711,5.811,8.815],
      [-1.718,-5.815,8.565],
      [-5.551,-2.452,8.662],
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
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.544,2.45],[1.71,5.814]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.46,0.65],[6.47,8.05,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.69,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-34-amsterdam",
  name: "Zwanebloemlaan 34",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00843/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
