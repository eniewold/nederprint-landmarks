// Prinsengracht 24 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176681",
  origin: [120895.25,487989.03],
  groundHeight: 43.615,
  groundSamplePoints: [[4.88,-2.895],[4.342,-3.8],[5.418,-1.99],[5.783,-3.431]],
  groundNapM: 0.625,
  parts: [
  {
    vertices: [
      [4.795,-0.383,-0.55],
      [2.644,-4.004,-0.55],
      [-4.793,0.416,-0.55],
      [-2.642,4.036,-0.55],
      [1.725,1.441,-0.55],
      [3.788,-2.078,-0.55],
      [-1.553,-1.51,-0.55],
      [-2.642,4.036,11.306],
      [-4.793,0.416,11.481],
      [2.644,-4.004,7.783],
      [3.788,-2.078,10.896],
      [-1.553,-1.51,7.95],
      [4.795,-0.383,7.754],
      [-0.181,0.188,11.344],
      [-0.181,0.188,10.942],
      [1.725,1.441,7.692],
      [1.725,1.441,11.247],
      [-1.22,-0.495,11.397],
      [-1.22,-0.495,9.407],
      [-1.553,-1.51,11.438],
    ],
    faces: [
      [6,3,4],
      [4,0,5],
      [5,1,6],
      [3,6,2],
      [4,5,6],
      [7,3,2],
      [2,8,7],
      [5,10,9],
      [9,1,5],
      [9,6,1],
      [6,9,11],
      [0,12,5],
      [10,5,12],
      [16,14,15],
      [14,16,13],
      [3,7,15],
      [15,4,3],
      [16,15,7],
      [17,18,14],
      [14,13,17],
      [4,15,0],
      [12,0,15],
      [11,2,6],
      [11,19,8],
      [2,11,8],
      [18,17,19],
      [19,11,18],
      [14,10,15],
      [12,15,10],
      [7,8,17],
      [13,16,7],
      [19,17,8],
      [17,13,7],
      [18,11,9],
      [9,10,14],
      [14,18,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.644,-4.015],[4.796,-0.395]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.57,0.72],[5.65,7.91,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 8.55,
    sill: true,
    ledge: 5.09,
    top: {"center":2.11,"width":3.13,"peak":10.94,"eave":8.4,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-24-amsterdam",
  name: "Prinsengracht 24",
  description: "De gevel aan de waterzijde is circa 4,21 m breed met tuitgevel. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01875/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
