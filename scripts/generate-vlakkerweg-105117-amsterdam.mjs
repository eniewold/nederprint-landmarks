// Vlakkerweg 105–117 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012074873",
  origin: [121801.68,490883.66],
  groundHeight: 44.667,
  groundSamplePoints: [[4.481,5.724],[1.646,7.941],[5.128,6.551],[2.293,8.768]],
  groundNapM: 1.677,
  parts: [
  {
    vertices: [
      [9.315,0.221,-0.55],
      [2.543,-8.438,-0.55],
      [-0.612,-5.973,-0.55],
      [-1.687,-7.313,-0.55],
      [-6.731,-3.397,-0.55],
      [-5.658,-2.056,-0.55],
      [-8.804,0.418,-0.55],
      [-2.022,9.088,-0.55],
      [-1.687,-7.313,11.141],
      [-0.612,-5.973,11.14],
      [-8.804,0.418,11.162],
      [-5.658,-2.056,11.153],
      [-2.022,9.088,11.151],
      [2.543,-8.438,11.131],
      [9.315,0.221,11.12],
      [-6.731,-3.397,11.155],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [7,0,2],
      [3,5,2],
      [5,7,2],
      [2,9,3],
      [8,3,9],
      [11,6,5],
      [6,11,10],
      [12,7,6],
      [6,10,12],
      [0,14,1],
      [13,1,14],
      [13,2,1],
      [2,13,9],
      [11,5,4],
      [4,15,11],
      [8,4,3],
      [4,8,15],
      [7,12,14],
      [14,0,7],
      [9,13,14],
      [15,8,11],
      [12,10,11],
      [9,14,12],
      [9,11,8],
      [9,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.318,0.227],[-2.02,9.094]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.59,0.72],[3.78,5.33,0.65],[6.34,7.89,0.65],[8.9,10.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.09,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-105117-amsterdam",
  name: "Vlakkerweg 105–117",
  description: "De gevel aan de waterzijde is circa 14,39 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00752/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
