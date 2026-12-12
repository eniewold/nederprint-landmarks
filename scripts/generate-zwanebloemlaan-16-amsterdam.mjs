// Zwanebloemlaan 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012132899",
  origin: [127956.93,485461.53],
  groundHeight: 43.906,
  groundSamplePoints: [[4.517,5.143],[3.536,6.004],[5.498,4.282],[5.21,5.932]],
  groundNapM: 0.916,
  parts: [
  {
    vertices: [
      [1.666,5.846,-0.55],
      [5.588,2.403,-0.55],
      [-1.675,-5.857,-0.55],
      [-5.597,-2.414,-0.55],
      [5.588,2.403,11.538],
      [1.666,5.846,11.53],
      [-1.675,-5.857,11.374],
      [-5.597,-2.414,11.365],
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
    line: [[5.588,2.407],[1.665,5.85]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.53,0.65],[6.54,8.19,0.65],[9.2,10.85,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.49,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-16-amsterdam",
  name: "Zwanebloemlaan 16",
  description: "De gevel aan de waterzijde is circa 5,22 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00834/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
