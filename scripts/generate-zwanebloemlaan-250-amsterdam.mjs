// Zwanebloemlaan 250 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012085933",
  origin: [128389.35,485081.81],
  groundHeight: 43.858,
  groundSamplePoints: [[4.52,5.145],[5.479,4.304],[3.562,5.986],[5.213,5.934]],
  groundNapM: 0.868,
  parts: [
  {
    vertices: [
      [1.714,5.81,-0.55],
      [5.547,2.445,-0.55],
      [-1.716,-5.817,-0.55],
      [-5.548,-2.452,-0.55],
      [-2.826,0.644,-0.55],
      [2.927,-0.536,-0.55],
      [5.547,2.445,8.781],
      [1.714,5.81,8.662],
      [-5.548,-2.452,5.87],
      [-1.716,-5.817,5.84],
      [2.927,-0.536,8.786],
      [2.927,-0.536,5.962],
      [1.784,1.21,8.738],
      [1.784,1.21,5.984],
      [-2.826,0.644,5.942],
      [-2.826,0.644,8.67],
      [0.372,0.615,8.724],
      [0.372,0.615,5.964],
      [-0.174,-0.677,8.736],
      [-0.174,-0.677,5.938],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [0,7,1],
      [6,1,7],
      [9,3,2],
      [3,9,8],
      [1,6,11],
      [11,5,1],
      [10,11,6],
      [12,13,11],
      [11,10,12],
      [5,11,9],
      [9,2,5],
      [14,0,4],
      [14,15,7],
      [0,14,7],
      [16,17,13],
      [13,12,16],
      [17,16,18],
      [18,19,17],
      [15,14,19],
      [19,18,15],
      [8,4,3],
      [4,8,14],
      [6,7,12],
      [12,10,6],
      [15,18,16],
      [12,7,16],
      [15,16,7],
      [13,17,11],
      [9,11,19],
      [14,8,19],
      [19,11,17],
      [9,19,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.547,2.448],[1.713,5.813]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.43,0.65],[6.44,8.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.65,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-250-amsterdam",
  name: "Zwanebloemlaan 250",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00949/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
