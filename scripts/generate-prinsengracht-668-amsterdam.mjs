// Prinsengracht 668 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179984",
  origin: [121322.15,486097.98],
  groundHeight: 43.743,
  groundSamplePoints: [[1.864,10.009],[0.31,10.353],[3.417,9.666],[2.09,11.034]],
  groundNapM: 0.753,
  parts: [
  {
    vertices: [
      [-1.535,9.391,-0.55],
      [4.679,8.018,-0.55],
      [-0.158,-13.459,-0.55],
      [-2.418,-12.949,-0.55],
      [-0.576,-4.781,-0.55],
      [-4.517,-3.894,-0.55],
      [-1.055,-4.674,-0.55],
      [1.717,-5.132,-0.55],
      [1.924,8.627,-0.55],
      [1.924,8.627,14.862],
      [-1.535,9.391,9.198],
      [4.679,8.018,9.955],
      [-4.517,-3.894,9.146],
      [-1.055,-4.674,14.821],
      [-0.576,-4.781,4.913],
      [-2.418,-12.949,4.939],
      [-0.158,-13.459,4.927],
      [1.717,-5.132,9.943],
      [1.717,-5.132,4.901],
      [-0.576,-4.781,13.968],
    ],
    faces: [
      [4,2,3],
      [0,6,5],
      [6,0,8],
      [8,1,7],
      [2,4,7],
      [6,8,4],
      [8,7,4],
      [0,10,8],
      [9,8,10],
      [8,9,11],
      [11,1,8],
      [12,0,5],
      [0,12,10],
      [12,5,6],
      [6,13,12],
      [14,4,3],
      [3,15,14],
      [16,3,2],
      [3,16,15],
      [1,11,18],
      [18,7,1],
      [17,18,11],
      [14,6,4],
      [14,19,13],
      [6,14,13],
      [17,14,18],
      [14,17,19],
      [7,18,2],
      [16,2,18],
      [12,9,10],
      [9,12,13],
      [9,13,19],
      [17,11,19],
      [9,19,11],
      [14,15,16],
      [16,18,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.679,8.004],[-1.535,9.378]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.93,0.72],[5.01,7.14,0.58],[8.04,10.16,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 10.8,
    sill: true,
    ledge: 4.45,
    top: {"center":3.18,"width":5.28,"peak":14.76,"eave":10.65,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-668-amsterdam",
  name: "Prinsengracht 668",
  description: "De gevel aan de waterzijde is circa 6,36 m breed met tuitgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01295/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
