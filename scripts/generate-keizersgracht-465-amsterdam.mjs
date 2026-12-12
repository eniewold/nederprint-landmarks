// Keizersgracht 465 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176401",
  origin: [120934.46,486573.18],
  groundHeight: 43.974,
  groundSamplePoints: [[-5.664,-4.645],[-6.567,-3.795],[-4.762,-5.494],[-6.384,-5.409]],
  groundNapM: 0.984,
  parts: [
  {
    vertices: [
      [3.284,5.548,-0.55],
      [6.258,1.661,-0.55],
      [-2.934,-5.374,-0.55],
      [-6.545,-1.978,-0.55],
      [1.128,3.896,-0.55],
      [4.781,0.531,-0.55],
      [-4.758,-3.659,-0.55],
      [3.284,5.548,4.771],
      [1.128,3.896,4.638],
      [2.898,2.265,17.178],
      [2.898,2.265,4.584],
      [1.128,3.896,12.578],
      [-4.758,-3.659,16.84],
      [-2.934,-5.374,12.037],
      [4.781,0.531,12.276],
      [4.781,0.531,4.526],
      [6.258,1.661,4.618],
      [-6.545,-1.978,12.146],
    ],
    faces: [
      [5,0,1],
      [4,2,6],
      [6,3,4],
      [0,5,4],
      [2,4,5],
      [4,8,0],
      [7,0,8],
      [8,11,10],
      [9,10,11],
      [13,6,2],
      [6,13,12],
      [10,9,14],
      [14,15,10],
      [15,5,1],
      [1,16,15],
      [3,17,8],
      [8,4,3],
      [11,8,17],
      [0,7,16],
      [16,1,0],
      [15,2,5],
      [15,14,13],
      [2,15,13],
      [17,3,6],
      [6,12,17],
      [10,15,16],
      [7,8,10],
      [10,16,7],
      [13,14,9],
      [9,12,13],
      [9,11,12],
      [17,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.544,-1.963],[-2.934,-5.36]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.59,0.72],[4.67,6.7,0.58],[7.6,9.63,0.58],[10.53,12.55,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.19,
    sill: true,
    ledge: 4.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-465-amsterdam",
  name: "Keizersgracht 465",
  description: "De gevel aan de waterzijde is circa 4,96 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-21-55_00435/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
