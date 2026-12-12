// Zwanebloemlaan 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012095856",
  origin: [128009.78,485415.12],
  groundHeight: 43.931,
  groundSamplePoints: [[4.517,5.143],[5.474,4.302],[3.559,5.985],[5.21,5.932]],
  groundNapM: 0.941,
  parts: [
  {
    vertices: [
      [1.711,5.808,-0.55],
      [5.541,2.442,-0.55],
      [-1.714,-5.813,-0.55],
      [-5.547,-2.447,-0.55],
      [5.541,2.442,8.697],
      [1.711,5.808,8.745],
      [-1.714,-5.813,8.54],
      [-5.547,-2.447,8.588],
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
    line: [[5.541,2.446],[1.71,5.812]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.44,0.65],[6.45,8.02,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.66,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-42-amsterdam",
  name: "Zwanebloemlaan 42",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00848/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
