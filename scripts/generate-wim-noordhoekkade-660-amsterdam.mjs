// Wim Noordhoekkade 660 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244119",
  origin: [129550.53,484472.58],
  groundHeight: 45.503,
  groundSamplePoints: [[5.906,3.471],[6.59,2.308],[5.222,4.635],[6.811,4.003]],
  groundNapM: 2.513,
  parts: [
  {
    vertices: [
      [3.374,5.114,-0.55],
      [6.111,0.461,-0.55],
      [-3.366,-5.105,-0.55],
      [-6.101,-0.451,-0.55],
      [-4.069,0.743,-0.55],
      [-1.094,-3.771,-0.55],
      [3.374,5.114,9.056],
      [-4.069,0.743,6.119],
      [-4.069,0.743,8.926],
      [-1.094,-3.771,6.123],
      [-1.094,-3.771,8.92],
      [-6.101,-0.451,6.141],
      [6.111,0.461,9.046],
      [-3.366,-5.105,6.147],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [7,8,6],
      [0,4,7],
      [7,6,0],
      [10,7,9],
      [7,10,8],
      [3,11,7],
      [7,4,3],
      [0,6,12],
      [12,1,0],
      [9,5,1],
      [9,12,10],
      [12,9,1],
      [11,3,2],
      [2,13,11],
      [9,2,5],
      [2,9,13],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.11,0.46],[3.374,5.114]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.67,0.65],[6.68,8.36,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.0,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "wim-noordhoekkade-660-amsterdam",
  name: "Wim Noordhoekkade 660",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02504/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
