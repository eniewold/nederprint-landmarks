// Amstelkade 187 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012224709",
  origin: [120873.02,484536.67],
  groundHeight: 43.212,
  groundSamplePoints: [[-1.395,-3.812],[-1.493,-4.858],[0.671,-4.007],[0.572,-5.052]],
  groundNapM: 0.222,
  parts: [
  {
    vertices: [
      [-2.305,-2.366,-0.55],
      [-1.834,2.754,-0.55],
      [2.297,2.374,-0.55],
      [1.826,-2.755,-0.55],
      [-1.834,2.754,5.07],
      [-2.305,-2.366,5.062],
      [2.297,2.374,5.14],
      [1.826,-2.755,5.132],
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
    line: [[-2.301,-2.371],[1.83,-2.76]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.24,0.72],[3.3,4.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.04,
    sill: false,
    ledge: 2.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "amstelkade-187-amsterdam",
  name: "Amstelkade 187",
  description: "De gevel aan de waterzijde is circa 4,15 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-15_09-44-59_00650/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
