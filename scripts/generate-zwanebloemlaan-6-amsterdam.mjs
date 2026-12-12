// Zwanebloemlaan 6 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073079",
  origin: [127937.53,485478.55],
  groundHeight: 44.232,
  groundSamplePoints: [[4.525,5.142],[5.483,4.301],[3.567,5.983],[5.218,5.931]],
  groundNapM: 1.242,
  parts: [
  {
    vertices: [
      [1.719,5.805,-0.55],
      [5.551,2.442,-0.55],
      [-1.71,-5.82,-0.55],
      [-5.543,-2.455,-0.55],
      [5.551,2.442,8.91],
      [1.719,5.805,8.936],
      [-1.71,-5.82,8.754],
      [-5.543,-2.455,8.779],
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
    line: [[5.551,2.445],[1.718,5.809]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.74,0.72],[3.93,5.58,0.65],[6.59,8.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.87,
    sill: false,
    ledge: 3.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-6-amsterdam",
  name: "Zwanebloemlaan 6",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00829/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
