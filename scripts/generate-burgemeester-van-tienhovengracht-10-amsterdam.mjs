// Burgemeester Van Tienhovengracht 10 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012061862",
  origin: [117221.08,487770.95],
  groundHeight: 43.459,
  groundSamplePoints: [[1.449,5.39],[0.259,5.703],[2.638,5.077],[1.716,6.405]],
  groundNapM: 0.469,
  parts: [
  {
    vertices: [
      [-1.386,-3.83,-0.55],
      [-1.504,-4.276,-0.55],
      [-3.148,-3.842,-0.55],
      [-3.031,-3.398,-0.55],
      [-3.389,-3.303,-0.55],
      [-1.273,4.722,-0.55],
      [3.485,3.468,-0.55],
      [1.369,-4.557,-0.55],
      [2.452,-0.449,-0.55],
      [-2.304,0.81,-0.55],
      [-3.031,-3.398,5.646],
      [-3.148,-3.842,5.398],
      [-2.304,0.81,7.946],
      [-3.389,-3.303,5.646],
      [-1.273,4.722,5.72],
      [-1.504,-4.276,5.399],
      [-1.386,-3.83,5.648],
      [3.485,3.468,5.718],
      [1.369,-4.557,5.651],
      [2.452,-0.449,7.948],
    ],
    faces: [
      [8,7,0],
      [3,1,2],
      [3,4,9],
      [9,5,6],
      [9,0,3],
      [1,3,0],
      [8,9,6],
      [0,9,8],
      [11,3,2],
      [3,11,10],
      [13,9,4],
      [9,13,12],
      [14,5,9],
      [9,12,14],
      [0,16,15],
      [15,1,0],
      [11,2,1],
      [1,15,11],
      [5,14,17],
      [17,6,5],
      [13,4,3],
      [3,10,13],
      [16,0,7],
      [7,18,16],
      [8,19,18],
      [18,7,8],
      [6,17,8],
      [19,8,17],
      [11,15,10],
      [12,13,10],
      [18,19,16],
      [16,10,15],
      [12,16,19],
      [12,10,16],
      [14,12,17],
      [19,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.484,3.458],[-1.274,4.711]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.71,0.72],[3.9,5.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.98,
    sill: false,
    ledge: 3.23,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-tienhovengracht-10-amsterdam",
  name: "Burgemeester Van Tienhovengracht 10",
  description: "De gevel aan de waterzijde is circa 4,92 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00897/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
