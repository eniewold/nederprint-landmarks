// Zwanebloemlaan 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122100",
  origin: [127968.52,485451.36],
  groundHeight: 43.934,
  groundSamplePoints: [[4.518,5.142],[5.499,4.28],[3.537,6.003],[5.211,5.931]],
  groundNapM: 0.944,
  parts: [
  {
    vertices: [
      [1.665,5.847,-0.55],
      [5.591,2.4,-0.55],
      [-1.673,-5.86,-0.55],
      [-5.598,-2.415,-0.55],
      [5.591,2.4,8.634],
      [1.665,5.847,8.698],
      [-1.673,-5.86,8.47],
      [-5.598,-2.415,8.534],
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
    line: [[5.59,2.404],[1.665,5.85]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.65,0.72],[3.84,5.4,0.65],[6.41,7.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.6,
    sill: false,
    ledge: 3.17,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-22-amsterdam",
  name: "Zwanebloemlaan 22",
  description: "De gevel aan de waterzijde is circa 5,22 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00837/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
