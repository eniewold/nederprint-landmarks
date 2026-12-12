// Zwanebloemlaan 226 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012126328",
  origin: [128321.67,485140.55],
  groundHeight: 43.843,
  groundSamplePoints: [[4.854,5.524],[5.736,4.749],[3.972,6.299],[5.547,6.313]],
  groundNapM: 0.853,
  parts: [
  {
    vertices: [
      [2.2,6.056,-0.55],
      [5.728,2.957,-0.55],
      [-2.19,-6.059,-0.55],
      [-5.72,-2.961,-0.55],
      [5.728,2.957,11.837],
      [2.2,6.056,11.902],
      [-2.19,-6.059,11.649],
      [-5.72,-2.961,11.714],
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
    line: [[5.728,2.96],[2.199,6.059]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.69,0.65],[6.7,8.43,0.65],[9.44,11.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.81,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-226-amsterdam",
  name: "Zwanebloemlaan 226",
  description: "De gevel aan de waterzijde is circa 4,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00931/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
