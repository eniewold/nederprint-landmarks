// Zwanebloemlaan 218 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012088389",
  origin: [128304.64,485155.52],
  groundHeight: 43.831,
  groundSamplePoints: [[4.855,5.533],[5.7,4.791],[4.01,6.274],[5.548,6.322]],
  groundNapM: 0.841,
  parts: [
  {
    vertices: [
      [-5.658,-3.027,-0.55],
      [2.275,5.998,-0.55],
      [5.655,3.031,-0.55],
      [-2.261,-6.008,-0.55],
      [2.275,5.998,11.871],
      [-5.658,-3.027,11.692],
      [5.655,3.031,11.926],
      [-2.261,-6.008,11.747],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [5,1,0],
      [1,5,4],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
      [2,6,7],
      [7,3,2],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.654,3.035],[2.275,6.001]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.7,0.65],[6.71,8.45,0.65],[9.46,11.2,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.84,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-218-amsterdam",
  name: "Zwanebloemlaan 218",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00926/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
