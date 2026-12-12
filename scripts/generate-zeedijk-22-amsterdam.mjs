// Zeedijk 22 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182547",
  origin: [121868.66,487636.35],
  groundHeight: 44.654,
  groundSamplePoints: [[-1.418,-5.359],[-5.401,1.011]],
  groundNapM: 1.664,
  parts: [
  {
    vertices: [
      [-5.561,-6.388,-0.55],
      [-8.016,-2.272,-0.55],
      [5.363,6.331,-0.55],
      [8.113,2.297,-0.55],
      [-2.714,1.137,-0.55],
      [-0.541,2.534,-0.55],
      [6.722,4.338,-0.55],
      [-6.803,-4.307,-0.55],
      [6.722,4.338,14.895],
      [5.363,6.331,10.786],
      [8.113,2.297,10.717],
      [-5.561,-6.388,10.861],
      [-2.714,1.137,10.868],
      [-8.016,-2.272,10.922],
      [-6.803,-4.307,14.957],
      [-0.541,2.534,10.846],
      [-0.541,2.534,13.158],
      [-0.022,1.222,13.207],
      [-2.714,1.137,13.171],
      [-1.077,0.546,13.213],
    ],
    faces: [
      [5,2,6],
      [5,3,0],
      [4,7,1],
      [0,4,5],
      [3,5,6],
      [4,0,7],
      [2,9,6],
      [8,6,9],
      [6,8,10],
      [10,3,6],
      [10,0,3],
      [0,10,11],
      [1,13,12],
      [12,4,1],
      [13,1,7],
      [7,14,13],
      [11,7,0],
      [7,11,14],
      [5,15,9],
      [9,2,5],
      [16,17,15],
      [18,12,19],
      [12,18,16],
      [5,4,15],
      [12,16,15],
      [12,15,4],
      [16,18,19],
      [19,17,16],
      [8,14,11],
      [11,10,8],
      [12,13,14],
      [9,15,17],
      [19,12,14],
      [8,9,17],
      [19,14,17],
      [8,17,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-8.016,-2.276],[-5.561,-6.391]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.43,0.72],[4.51,6.22,0.58],[7.12,8.83,0.58],[9.73,11.44,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.8,
    sill: true,
    ledge: 3.67,
    top: {"center":2.4,"width":3.71,"peak":14.87,"eave":11.65,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "zeedijk-22-amsterdam",
  name: "Zeedijk 22",
  description: "De gevel aan de waterzijde is circa 4,79 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/01/25/TMX7316010203-001981/pano_0000_000290/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
