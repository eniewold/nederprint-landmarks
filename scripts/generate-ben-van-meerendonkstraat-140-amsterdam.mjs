// Ben van Meerendonkstraat 140 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252098",
  origin: [129363.23,484672.38],
  groundHeight: 44.709,
  groundSamplePoints: [[-5.189,-5.911],[-6.204,-5.02],[-4.175,-6.802],[-5.882,-6.7]],
  groundNapM: 1.719,
  parts: [
  {
    vertices: [
      [1.851,6.024,-0.55],
      [2.342,6.603,-0.55],
      [5.776,3.585,-0.55],
      [6.331,3.117,-0.55],
      [-2.269,-6.677,-0.55],
      [-6.327,-3.112,-0.55],
      [1.795,6.139,-0.55],
      [-5.266,-1.904,-0.55],
      [-1.272,-5.544,-0.55],
      [-5.266,-1.904,9.522],
      [-5.266,-1.904,6.739],
      [-1.272,-5.544,6.707],
      [-1.272,-5.544,9.505],
      [-6.327,-3.112,6.702],
      [6.331,3.117,9.838],
      [5.776,3.585,9.839],
      [2.342,6.603,9.851],
      [-2.269,-6.677,6.672],
      [1.851,6.024,9.829],
      [1.795,6.139,9.831],
    ],
    faces: [
      [7,6,0],
      [0,1,2],
      [2,3,8],
      [8,4,5],
      [8,7,0],
      [0,2,8],
      [7,8,5],
      [12,10,11],
      [10,12,9],
      [13,7,5],
      [7,13,10],
      [2,15,14],
      [14,3,2],
      [1,16,15],
      [15,2,1],
      [3,14,11],
      [11,8,3],
      [12,11,14],
      [8,11,17],
      [17,4,8],
      [17,5,4],
      [5,17,13],
      [6,19,18],
      [18,0,6],
      [18,1,0],
      [1,18,16],
      [10,6,7],
      [10,9,19],
      [6,10,19],
      [11,10,13],
      [13,17,11],
      [15,16,18],
      [12,14,15],
      [19,9,18],
      [12,15,18],
      [12,18,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.328,-3.114],[-2.269,-6.679]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.05,0.72],[4.24,6.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.65,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-140-amsterdam",
  name: "Ben van Meerendonkstraat 140",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02818/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
