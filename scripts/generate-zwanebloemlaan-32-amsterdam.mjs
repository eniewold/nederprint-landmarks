// Zwanebloemlaan 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012094264",
  origin: [127989.17,485433.21],
  groundHeight: 43.876,
  groundSamplePoints: [[4.524,5.151],[5.482,4.31],[3.566,5.992],[5.217,5.94]],
  groundNapM: 0.886,
  parts: [
  {
    vertices: [
      [1.718,5.814,-0.55],
      [5.551,2.451,-0.55],
      [-1.711,-5.812,-0.55],
      [-5.545,-2.447,-0.55],
      [5.551,2.451,8.721],
      [1.718,5.814,8.788],
      [-1.711,-5.812,8.637],
      [-5.545,-2.447,8.704],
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
    line: [[5.55,2.454],[1.717,5.818]],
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
  slug: "zwanebloemlaan-32-amsterdam",
  name: "Zwanebloemlaan 32",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00842/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
