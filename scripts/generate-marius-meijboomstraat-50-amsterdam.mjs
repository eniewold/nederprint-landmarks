// Marius Meijboomstraat 50 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145579",
  origin: [129315.29,484841.86],
  groundHeight: 45.239,
  groundSamplePoints: [[4.366,4.984],[5.381,4.093],[3.352,5.875],[5.059,5.773]],
  groundNapM: 2.249,
  parts: [
  {
    vertices: [
      [1.447,5.753,-0.55],
      [5.505,2.189,-0.55],
      [-1.438,-5.737,-0.55],
      [-5.51,-2.185,-0.55],
      [2.34,-1.425,-0.55],
      [-1.723,2.137,-0.55],
      [5.505,2.189,9.167],
      [1.447,5.753,9.155],
      [-1.723,2.137,6.14],
      [-1.723,2.137,9.119],
      [-5.51,-2.185,6.165],
      [-1.438,-5.737,6.162],
      [2.34,-1.425,6.138],
      [2.34,-1.425,9.13],
    ],
    faces: [
      [5,1,4],
      [5,2,3],
      [1,5,0],
      [2,5,4],
      [0,7,1],
      [6,1,7],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [8,5,3],
      [3,10,8],
      [11,3,2],
      [3,11,10],
      [9,8,12],
      [12,13,9],
      [1,6,12],
      [12,4,1],
      [13,12,6],
      [4,12,2],
      [11,2,12],
      [7,9,6],
      [13,6,9],
      [8,10,11],
      [11,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.505,2.187],[1.446,5.752]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.74,0.65],[6.75,8.48,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.12,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "marius-meijboomstraat-50-amsterdam",
  name: "Marius Meijboomstraat 50",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-31-04_00238/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
