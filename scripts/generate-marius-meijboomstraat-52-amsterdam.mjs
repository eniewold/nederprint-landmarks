// Marius Meijboomstraat 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012069388",
  origin: [129319.36,484838.3],
  groundHeight: 45.234,
  groundSamplePoints: [[4.356,4.979],[5.371,4.088],[3.341,5.87],[5.049,5.768]],
  groundNapM: 2.244,
  parts: [
  {
    vertices: [
      [1.435,5.749,-0.55],
      [5.496,2.182,-0.55],
      [-1.436,-5.731,-0.55],
      [-5.508,-2.177,-0.55],
      [2.26,-1.511,-0.55],
      [-1.744,2.118,-0.55],
      [5.496,2.182,9.174],
      [1.435,5.749,9.189],
      [-1.744,2.118,6.147],
      [-1.744,2.118,9.127],
      [2.26,-1.511,6.135],
      [2.26,-1.511,9.112],
      [-5.508,-2.177,6.18],
      [-1.436,-5.731,6.168],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [4,3,5],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [8,9,7],
      [0,8,7],
      [11,8,10],
      [8,11,9],
      [1,6,10],
      [10,4,1],
      [11,10,6],
      [8,5,3],
      [3,12,8],
      [13,3,2],
      [3,13,12],
      [4,10,2],
      [13,2,10],
      [7,9,6],
      [11,6,9],
      [8,12,10],
      [13,10,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.495,2.182],[1.435,5.747]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.75,0.65],[6.76,8.49,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.13,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "marius-meijboomstraat-52-amsterdam",
  name: "Marius Meijboomstraat 52",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-31-04_00239/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
