// Mezquitalaan 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012093006",
  origin: [117249.52,487025.42],
  groundHeight: 42.294,
  groundSamplePoints: [[-0.753,6.767],[0.511,6.91],[-2.017,6.624],[-0.871,7.811]],
  groundNapM: -0.696,
  parts: [
  {
    vertices: [
      [-2.523,5.22,-0.55],
      [-2.536,5.349,-0.55],
      [-0.846,5.541,-0.55],
      [-0.832,5.412,-0.55],
      [1.928,5.724,-0.55],
      [3.152,-5.168,-0.55],
      [-1.904,-5.743,-0.55],
      [-3.128,5.151,-0.55],
      [-0.832,5.412,8.294],
      [-0.846,5.541,8.292],
      [1.928,5.724,8.302],
      [-2.536,5.349,8.287],
      [-2.523,5.22,8.29],
      [-3.128,5.151,8.288],
      [-1.904,-5.743,8.475],
      [3.152,-5.168,8.489],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [0,6,7],
      [1,3,0],
      [6,3,5],
      [6,0,3],
      [2,9,3],
      [8,3,9],
      [3,8,4],
      [10,4,8],
      [11,1,0],
      [0,12,11],
      [1,11,2],
      [9,2,11],
      [7,13,0],
      [12,0,13],
      [13,7,6],
      [6,14,13],
      [14,6,5],
      [5,15,14],
      [4,10,5],
      [15,5,10],
      [13,14,12],
      [9,11,8],
      [15,10,8],
      [12,14,8],
      [12,8,11],
      [15,8,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.927,5.712],[-3.129,5.14]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.14,0.72],[5.33,7.9,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.26,
    sill: false,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-5-amsterdam",
  name: "Mezquitalaan 5",
  description: "De gevel aan de waterzijde is circa 5,09 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00871/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
