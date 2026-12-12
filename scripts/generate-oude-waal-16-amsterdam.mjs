// Oude Waal 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171766",
  origin: [122072.51,487345.76],
  groundHeight: 44.441,
  groundSamplePoints: [[4.373,6.584],[6.137,4.939],[5.971,6.53],[6.853,5.707]],
  groundNapM: 1.451,
  parts: [
  {
    vertices: [
      [-2.572,-6.412,-0.55],
      [-6.111,-3.152,-0.55],
      [2.57,6.419,-0.55],
      [6.099,3.128,-0.55],
      [-4.238,-4.877,-0.55],
      [1.402,5.132,-0.55],
      [3.146,5.881,-0.55],
      [4.531,4.59,-0.55],
      [4.531,4.59,11.977],
      [3.146,5.881,8.884],
      [-6.111,-3.152,7.755],
      [-4.238,-4.877,11.914],
      [1.402,5.132,7.62],
      [2.57,6.419,9.22],
      [1.402,5.132,9.073],
      [2.32,4.996,9.356],
      [2.32,4.996,8.872],
      [3.146,5.881,9.463],
      [6.099,3.128,8.858],
      [-2.572,-6.412,8.617],
    ],
    faces: [
      [5,0,4],
      [4,1,5],
      [5,2,6],
      [5,7,3],
      [0,5,3],
      [7,5,6],
      [6,9,7],
      [8,7,9],
      [10,1,4],
      [4,11,10],
      [12,5,1],
      [1,10,12],
      [12,2,5],
      [12,14,13],
      [2,12,13],
      [9,17,15],
      [15,16,9],
      [2,13,9],
      [9,6,2],
      [17,9,13],
      [14,12,16],
      [16,15,14],
      [7,8,18],
      [18,3,7],
      [19,4,0],
      [4,19,11],
      [3,18,19],
      [19,0,3],
      [17,13,15],
      [14,15,13],
      [16,8,9],
      [16,12,10],
      [10,8,16],
      [8,10,11],
      [8,11,18],
      [19,18,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.099,3.129],[2.57,6.419]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.31,0.72],[4.39,6.08,0.58],[6.98,8.68,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 9.32,
    sill: true,
    ledge: 3.83,
    top: {"center":2.41,"width":3.74,"peak":12.11,"eave":9.17,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "oude-waal-16-amsterdam",
  name: "Oude Waal 16",
  description: "De gevel aan de waterzijde is circa 4,82 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01999/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
