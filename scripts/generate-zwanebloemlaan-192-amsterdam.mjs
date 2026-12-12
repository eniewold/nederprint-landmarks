// Zwanebloemlaan 192 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012098647",
  origin: [128257.08,485197.27],
  groundHeight: 43.851,
  groundSamplePoints: [[4.852,5.531],[5.733,4.758],[3.971,6.305],[5.545,6.32]],
  groundNapM: 0.861,
  parts: [
  {
    vertices: [
      [5.271,3.364,-0.55],
      [5.637,2.868,-0.55],
      [-2.199,-6.058,-0.55],
      [-5.723,-2.966,-0.55],
      [2.2,6.06,-0.55],
      [-5.723,-2.966,11.73],
      [-2.199,-6.058,11.723],
      [5.271,3.364,11.904],
      [2.2,6.06,11.91],
      [5.637,2.868,11.901],
    ],
    faces: [
      [0,1,2],
      [0,3,4],
      [3,0,2],
      [6,3,2],
      [3,6,5],
      [4,8,7],
      [7,0,4],
      [5,4,3],
      [4,5,8],
      [1,9,6],
      [6,2,1],
      [0,7,9],
      [9,1,0],
      [5,6,7],
      [7,8,5],
      [9,7,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.723,2.97],[2.199,6.064]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.72,0.65],[6.73,8.47,0.65],[9.48,11.22,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.86,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-192-amsterdam",
  name: "Zwanebloemlaan 192",
  description: "De gevel aan de waterzijde is circa 4,69 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00914/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
