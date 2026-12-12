// Zwanebloemlaan 14 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012138592",
  origin: [127953.0,485464.97],
  groundHeight: 43.868,
  groundSamplePoints: [[4.521,5.148],[5.503,4.286],[3.539,6.01],[5.214,5.937]],
  groundNapM: 0.878,
  parts: [
  {
    vertices: [
      [1.667,5.854,-0.55],
      [5.596,2.406,-0.55],
      [-1.667,-5.854,-0.55],
      [-5.595,-2.408,-0.55],
      [5.596,2.406,11.57],
      [1.667,5.854,11.58],
      [-1.667,-5.854,11.395],
      [-5.595,-2.408,11.405],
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
    line: [[5.595,2.41],[1.667,5.857]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.7,0.72],[3.89,5.55,0.65],[6.56,8.22,0.65],[9.23,10.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.53,
    sill: false,
    ledge: 3.22,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-14-amsterdam",
  name: "Zwanebloemlaan 14",
  description: "De gevel aan de waterzijde is circa 5,23 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00833/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
