// Brouwersgracht 88 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179937",
  origin: [121164.16,488115.1],
  groundHeight: 44.358,
  groundSamplePoints: [[-3.173,-6.113],[-4.542,-5.593],[-3.545,-7.094],[-4.914,-6.575]],
  groundNapM: 1.368,
  parts: [
  {
    vertices: [
      [-5.43,-3.817,-0.55],
      [0.234,6.233,-0.55],
      [5.288,3.401,-0.55],
      [0.046,-5.895,-0.55],
      [-3.646,-4.494,-0.55],
      [-2.585,-4.897,-0.55],
      [3.256,4.539,-0.55],
      [3.256,4.539,13.087],
      [0.234,6.233,7.894],
      [5.288,3.401,9.666],
      [-2.585,-4.897,13.168],
      [-2.585,-4.897,5.241],
      [0.046,-5.895,9.104],
      [-3.646,-4.494,5.161],
      [-5.43,-3.817,8.688],
      [-3.646,-4.494,11.497],
      [-2.443,-4.667,13.166],
      [-2.443,-4.667,5.711],
    ],
    faces: [
      [4,0,1],
      [6,2,3],
      [1,5,4],
      [5,1,6],
      [5,6,3],
      [1,8,6],
      [7,6,8],
      [6,7,9],
      [9,2,6],
      [11,5,3],
      [11,12,10],
      [12,11,3],
      [13,4,5],
      [5,11,13],
      [2,9,12],
      [12,3,2],
      [8,1,0],
      [0,14,8],
      [13,0,4],
      [13,15,14],
      [0,13,14],
      [10,17,11],
      [17,10,16],
      [15,13,17],
      [17,16,15],
      [17,13,11],
      [12,9,16],
      [16,10,12],
      [7,16,9],
      [14,7,8],
      [7,14,15],
      [7,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.432,-3.812],[0.044,-5.889]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.58,0.72],[4.66,6.54,0.58],[7.44,9.32,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.96,
    sill: true,
    ledge: 4.1,
    top: {"center":2.93,"width":4.78,"peak":15.03,"eave":9.81,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "brouwersgracht-88-amsterdam",
  name: "Brouwersgracht 88",
  description: "De gevel aan de waterzijde is circa 5,86 m breed met halsgevel. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_02089/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
