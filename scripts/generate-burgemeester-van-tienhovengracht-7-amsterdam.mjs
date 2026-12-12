// Burgemeester Van Tienhovengracht 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073760",
  origin: [117235.36,487767.19],
  groundHeight: 43.441,
  groundSamplePoints: [[1.442,5.39],[2.631,5.077],[0.252,5.703],[1.709,6.405]],
  groundNapM: 0.451,
  parts: [
  {
    vertices: [
      [-1.452,-3.815,-0.55],
      [-1.57,-4.26,-0.55],
      [-3.204,-3.829,-0.55],
      [-3.087,-3.385,-0.55],
      [-3.396,-3.305,-0.55],
      [-1.281,4.72,-0.55],
      [3.477,3.469,-0.55],
      [1.362,-4.556,-0.55],
      [-2.319,0.781,-0.55],
      [2.444,-0.452,-0.55],
      [-1.57,-4.26,5.399],
      [-1.452,-3.815,5.649],
      [-1.281,4.72,5.736],
      [-2.319,0.781,7.953],
      [-3.087,-3.385,5.651],
      [-3.204,-3.829,5.401],
      [3.477,3.469,5.751],
      [1.362,-4.556,5.646],
      [-3.396,-3.305,5.652],
      [2.444,-0.452,7.957],
    ],
    faces: [
      [3,1,2],
      [3,4,8],
      [9,5,6],
      [0,9,7],
      [1,3,0],
      [5,9,8],
      [8,9,0],
      [8,0,3],
      [0,11,10],
      [10,1,0],
      [12,5,8],
      [8,13,12],
      [15,3,2],
      [3,15,14],
      [10,2,1],
      [2,10,15],
      [5,12,6],
      [16,6,12],
      [17,0,7],
      [0,17,11],
      [18,8,4],
      [8,18,13],
      [14,4,3],
      [4,14,18],
      [9,19,17],
      [17,7,9],
      [6,16,9],
      [19,9,16],
      [15,10,14],
      [13,18,14],
      [17,19,11],
      [11,14,10],
      [13,11,19],
      [13,14,11],
      [12,13,19],
      [19,16,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.477,3.458],[-1.281,4.71]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.72,0.72],[3.91,5.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.99,
    sill: false,
    ledge: 3.24,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-tienhovengracht-7-amsterdam",
  name: "Burgemeester Van Tienhovengracht 7",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00900/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
