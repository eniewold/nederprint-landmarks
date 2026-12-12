// Zwanebloemlaan 228 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012096885",
  origin: [128325.2,485137.45],
  groundHeight: 43.845,
  groundSamplePoints: [[4.854,5.524],[5.736,4.749],[3.971,6.299],[5.547,6.313]],
  groundNapM: 0.855,
  parts: [
  {
    vertices: [
      [2.198,6.057,-0.55],
      [5.728,2.956,-0.55],
      [-2.188,-6.06,-0.55],
      [-5.72,-2.959,-0.55],
      [5.728,2.956,11.846],
      [2.198,6.057,11.827],
      [-2.188,-6.06,11.724],
      [-5.72,-2.959,11.704],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,7],
      [7,6,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.728,2.96],[2.198,6.06]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.68,0.65],[6.69,8.41,0.65],[9.42,11.15,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.79,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-228-amsterdam",
  name: "Zwanebloemlaan 228",
  description: "De gevel aan de waterzijde is circa 4,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00932/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
