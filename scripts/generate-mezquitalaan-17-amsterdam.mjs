// Mezquitalaan 17 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012115093",
  origin: [117210.48,487020.89],
  groundHeight: 42.556,
  groundSamplePoints: [[-3.915,-2.854],[-4.959,-2.972]],
  groundNapM: -0.434,
  parts: [
  {
    vertices: [
      [-2.495,5.319,-0.55],
      [-2.505,5.417,-0.55],
      [-0.827,5.607,-0.55],
      [-0.815,5.509,-0.55],
      [1.984,5.827,-0.55],
      [3.22,-5.061,-0.55],
      [-2.234,-5.676,-0.55],
      [-2.686,-1.695,-0.55],
      [-2.298,-1.651,-0.55],
      [-3.082,5.253,-0.55],
      [-0.815,5.509,8.076],
      [-0.827,5.607,8.075],
      [1.984,5.827,8.051],
      [-2.505,5.417,8.09],
      [-2.495,5.319,8.091],
      [-3.082,5.253,8.096],
      [-2.298,-1.651,8.165],
      [-2.686,-1.695,8.168],
      [-2.234,-5.676,8.207],
      [3.22,-5.061,8.159],
    ],
    faces: [
      [3,1,2],
      [8,4,5],
      [8,6,7],
      [8,9,0],
      [1,3,0],
      [6,8,5],
      [8,0,3],
      [4,8,3],
      [2,11,3],
      [10,3,11],
      [3,10,12],
      [12,4,3],
      [13,1,0],
      [0,14,13],
      [1,13,11],
      [11,2,1],
      [9,15,14],
      [14,0,9],
      [15,9,8],
      [8,16,15],
      [7,17,16],
      [16,8,7],
      [17,7,6],
      [6,18,17],
      [4,12,5],
      [19,5,12],
      [19,6,5],
      [6,19,18],
      [16,17,18],
      [14,15,16],
      [11,13,10],
      [19,12,16],
      [16,18,19],
      [14,10,13],
      [10,16,12],
      [16,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.984,5.816],[-3.083,5.241]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.81,4.02,0.72],[5.21,7.67,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.03,
    sill: false,
    ledge: 4.26,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-17-amsterdam",
  name: "Mezquitalaan 17",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00901/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
