// Vlakkerweg 33–41 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012133389",
  origin: [121870.0,490830.24],
  groundHeight: 44.918,
  groundSamplePoints: [[4.475,5.717],[1.614,7.956],[5.122,6.544],[2.26,8.783]],
  groundNapM: 1.928,
  parts: [
  {
    vertices: [
      [-0.671,-5.924,-0.55],
      [-1.753,-7.297,-0.55],
      [-6.773,-3.346,-0.55],
      [-5.699,-2.005,-0.55],
      [-8.853,0.469,-0.55],
      [-2.083,9.125,-0.55],
      [9.205,0.296,-0.55],
      [9.144,0.214,-0.55],
      [9.302,0.091,-0.55],
      [2.611,-8.49,-0.55],
      [-1.753,-7.297,8.181],
      [-0.671,-5.924,8.182],
      [-8.853,0.469,8.172],
      [-5.699,-2.005,8.176],
      [-2.083,9.125,8.175],
      [2.611,-8.49,8.185],
      [9.302,0.091,8.188],
      [9.144,0.214,8.188],
      [-6.773,-3.346,8.175],
      [9.205,0.296,8.188],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [5,6,7],
      [7,8,9],
      [1,3,0],
      [3,5,7],
      [7,9,0],
      [0,3,7],
      [0,11,10],
      [10,1,0],
      [12,4,3],
      [3,13,12],
      [12,5,4],
      [5,12,14],
      [8,16,15],
      [15,9,8],
      [7,17,16],
      [16,8,7],
      [18,3,2],
      [3,18,13],
      [18,2,1],
      [1,10,18],
      [5,14,6],
      [19,6,14],
      [11,0,9],
      [9,15,11],
      [6,19,17],
      [17,7,6],
      [15,16,17],
      [18,10,13],
      [14,12,13],
      [17,19,14],
      [11,15,17],
      [11,13,10],
      [17,14,13],
      [13,11,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.367,0.177],[-2.08,9.131]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.81,2.78,0.72],[3.97,5.37,0.65],[6.38,7.78,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.14,
    sill: false,
    ledge: 3.02,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-3341-amsterdam",
  name: "Vlakkerweg 33–41",
  description: "De gevel aan de waterzijde is circa 14,53 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00735/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
