// Ben van Meerendonkstraat 62 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012145009",
  origin: [129128.69,484880.04],
  groundHeight: 46.021,
  groundSamplePoints: [[-4.194,-4.786],[-5.095,-3.997],[-3.293,-5.576],[-4.886,-5.576]],
  groundNapM: 3.031,
  courts: 0,
  parts: [
  {
    vertices: [
      [-1.501,-5.35,-0.55],
      [-5.105,-2.191,-0.55],
      [1.654,5.51,-0.55],
      [1.875,5.316,-0.55],
      [1.715,5.134,-0.55],
      [4.87,2.367,-0.55],
      [5.031,2.55,-0.55],
      [5.253,2.352,-0.55],
      [-5.105,-2.191,9.119],
      [-1.501,-5.35,9.123],
      [5.031,2.55,9.153],
      [4.87,2.367,9.152],
      [5.253,2.352,9.153],
      [1.715,5.134,9.148],
      [1.875,5.316,9.149],
      [1.654,5.51,9.149],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [5,6,7],
      [1,4,0],
      [5,7,0],
      [0,4,5],
      [8,1,0],
      [0,9,8],
      [11,6,5],
      [6,11,10],
      [6,10,12],
      [12,7,6],
      [7,12,9],
      [9,0,7],
      [4,13,5],
      [11,5,13],
      [3,14,13],
      [13,4,3],
      [2,15,14],
      [14,3,2],
      [8,2,1],
      [2,8,15],
      [13,14,15],
      [12,10,11],
      [8,9,13],
      [13,15,8],
      [12,11,9],
      [11,13,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.106,-2.192],[-1.502,-5.35]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.72,0.65],[6.73,8.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.08,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-62-amsterdam",
  name: "Ben van Meerendonkstraat 62",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04942/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
