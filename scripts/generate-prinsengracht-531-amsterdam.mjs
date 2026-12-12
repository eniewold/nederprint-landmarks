// Prinsengracht 531 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173553",
  origin: [120660.75,486908.28],
  groundHeight: 44.339,
  groundSamplePoints: [[-5.487,0.785],[-5.389,2.114],[-5.585,-0.544],[-6.534,0.862]],
  groundNapM: 1.349,
  parts: [
  {
    vertices: [
      [-3.944,3.359,-0.55],
      [4.299,2.833,-0.55],
      [3.901,-3.383,-0.55],
      [-3.541,-2.872,-0.55],
      [-4.334,-1.955,-0.55],
      [-4.177,0.181,-0.55],
      [4.097,-0.326,-0.55],
      [-3.944,3.359,10.215],
      [-4.177,0.181,14.895],
      [3.901,-3.383,10.369],
      [4.097,-0.326,14.934],
      [-3.541,-2.872,10.417],
      [-4.334,-1.955,11.703],
      [4.299,2.833,10.287],
    ],
    faces: [
      [6,0,1],
      [3,6,2],
      [5,3,4],
      [0,6,5],
      [3,5,6],
      [7,0,5],
      [5,8,7],
      [6,10,9],
      [9,2,6],
      [9,3,2],
      [3,9,11],
      [12,5,4],
      [5,12,8],
      [0,7,1],
      [13,1,7],
      [11,4,3],
      [4,11,12],
      [1,13,6],
      [10,6,13],
      [10,11,9],
      [11,10,8],
      [11,8,12],
      [7,8,10],
      [10,13,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.945,3.344],[-4.336,-1.972]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.42,0.72],[4.09,5.79,0.58],[7.09,8.79,0.58],[9.59,11.29,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.75,
    sill: true,
    ledge: 3.66,
    top: {"center":2.67,"width":4.25,"peak":17.19,"eave":11.6,"form":"hals","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-531-amsterdam",
  name: "Prinsengracht 531",
  description: "De gevel aan de waterzijde is circa 5,33 m breed met halsgevel. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02266/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
