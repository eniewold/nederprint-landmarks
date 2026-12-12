// Zwanebloemlaan 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012116682",
  origin: [127972.39,485447.96],
  groundHeight: 43.896,
  groundSamplePoints: [[4.522,5.141],[3.566,5.98],[5.478,4.302],[5.215,5.93]],
  groundNapM: 0.906,
  parts: [
  {
    vertices: [
      [1.721,5.8,-0.55],
      [5.543,2.446,-0.55],
      [-1.72,-5.816,-0.55],
      [-5.543,-2.46,-0.55],
      [5.543,2.446,8.815],
      [1.721,5.8,8.746],
      [-1.72,-5.816,8.791],
      [-5.543,-2.46,8.722],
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
    line: [[5.543,2.449],[1.72,5.804]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.69,0.72],[3.88,5.48,0.65],[6.49,8.08,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.72,
    sill: false,
    ledge: 3.21,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-24-amsterdam",
  name: "Zwanebloemlaan 24",
  description: "De gevel aan de waterzijde is circa 5,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00838/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
