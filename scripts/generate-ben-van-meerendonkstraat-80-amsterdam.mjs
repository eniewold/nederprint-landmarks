// Ben van Meerendonkstraat 80 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012116080",
  origin: [129162.39,484850.46],
  groundHeight: 45.17,
  groundSamplePoints: [[-4.192,-4.783],[-5.098,-3.987],[-3.286,-5.578],[-4.885,-5.572]],
  groundNapM: 2.18,
  courts: 0,
  parts: [
  {
    vertices: [
      [5.112,2.186,-0.55],
      [-1.488,-5.359,-0.55],
      [-5.112,-2.177,-0.55],
      [1.659,5.511,-0.55],
      [1.877,5.322,-0.55],
      [1.711,5.132,-0.55],
      [4.879,2.369,-0.55],
      [1.711,5.132,9.2],
      [1.877,5.322,9.2],
      [1.659,5.511,9.2],
      [-1.488,-5.359,9.184],
      [5.112,2.186,9.202],
      [4.879,2.369,9.202],
      [-5.112,-2.177,9.181],
    ],
    faces: [
      [5,1,2],
      [5,3,4],
      [1,6,0],
      [3,5,2],
      [1,5,6],
      [4,8,7],
      [7,5,4],
      [9,8,3],
      [4,3,8],
      [0,11,10],
      [10,1,0],
      [6,12,11],
      [11,0,6],
      [13,3,2],
      [3,13,9],
      [13,2,1],
      [1,10,13],
      [5,7,6],
      [12,6,7],
      [10,11,12],
      [9,13,7],
      [7,8,9],
      [10,12,7],
      [10,7,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.113,-2.177],[-1.489,-5.359]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.76,0.65],[6.77,8.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.14,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-80-amsterdam",
  name: "Ben van Meerendonkstraat 80",
  description: "De gevel aan de waterzijde is circa 4,82 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00129/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
