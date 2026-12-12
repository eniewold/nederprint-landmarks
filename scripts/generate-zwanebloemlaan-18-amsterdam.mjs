// Zwanebloemlaan 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012146163",
  origin: [127960.8,485458.12],
  groundHeight: 43.933,
  groundSamplePoints: [[4.525,5.15],[5.483,4.309],[3.567,5.991],[5.218,5.939]],
  groundNapM: 0.943,
  parts: [
  {
    vertices: [
      [1.718,5.813,-0.55],
      [5.551,2.45,-0.55],
      [-1.711,-5.812,-0.55],
      [-5.545,-2.447,-0.55],
      [5.551,2.45,11.548],
      [1.718,5.813,11.494],
      [-1.711,-5.812,11.383],
      [-5.545,-2.447,11.329],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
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
    line: [[5.551,2.453],[1.718,5.817]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.52,0.65],[6.53,8.17,0.65],[9.18,10.82,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.46,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-18-amsterdam",
  name: "Zwanebloemlaan 18",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00835/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
