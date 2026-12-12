// Reguliersgracht 60 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179870",
  origin: [121521.16,486200.47],
  groundHeight: 43.601,
  groundSamplePoints: [[5.965,0.229],[5.923,1.212],[7.014,0.274],[7.057,-0.709]],
  groundNapM: 0.611,
  parts: [
  {
    vertices: [
      [4.701,-1.783,-0.55],
      [-4.55,-2.116,-0.55],
      [-4.691,1.817,-0.55],
      [4.53,2.149,-0.55],
      [4.619,0.11,-0.55],
      [-4.618,-0.223,-0.55],
      [4.619,0.11,14.267],
      [4.53,2.149,10.694],
      [-4.618,-0.223,14.112],
      [-4.55,-2.116,10.555],
      [-4.691,1.817,10.536],
      [4.701,-1.783,10.707],
    ],
    faces: [
      [4,0,1],
      [3,5,2],
      [5,3,4],
      [5,4,1],
      [3,7,4],
      [6,4,7],
      [9,5,1],
      [5,9,8],
      [10,2,5],
      [5,8,10],
      [2,10,3],
      [7,3,10],
      [9,1,0],
      [0,11,9],
      [4,6,11],
      [11,0,4],
      [8,6,7],
      [7,10,8],
      [9,6,8],
      [6,9,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.702,-1.796],[4.531,2.136]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.23,0.72],[5.31,7.69,0.58],[8.59,10.97,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.61,
    sill: true,
    ledge: 4.75,
    top: {"center":1.97,"width":2.86,"peak":15.22,"eave":11.46,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "reguliersgracht-60-amsterdam",
  name: "Reguliersgracht 60",
  description: "De gevel aan de waterzijde is circa 3,94 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01201/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
