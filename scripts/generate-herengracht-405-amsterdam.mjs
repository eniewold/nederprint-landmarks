// Herengracht 405 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176529",
  origin: [120943.78,486766.91],
  groundHeight: 43.77,
  groundSamplePoints: [[-3.179,-4.032],[-3.874,-3.374],[-3.9,-4.794],[-3.205,-5.452]],
  groundNapM: 0.78,
  parts: [
  {
    vertices: [
      [1.257,4.167,-0.55],
      [3.716,2.44,-0.55],
      [-0.861,-4.381,-0.55],
      [-3.641,-1.752,-0.55],
      [-3.601,-1.702,-0.55],
      [-3.702,-1.622,-0.55],
      [3.716,2.44,12.841],
      [1.257,4.167,12.861],
      [-3.702,-1.622,12.7],
      [-3.601,-1.702,12.699],
      [-3.641,-1.752,12.697],
      [-0.861,-4.381,12.66],
    ],
    faces: [
      [4,1,2],
      [2,3,4],
      [4,5,0],
      [1,4,0],
      [0,7,6],
      [6,1,0],
      [8,0,5],
      [0,8,7],
      [9,5,4],
      [5,9,8],
      [10,4,3],
      [4,10,9],
      [11,3,2],
      [3,11,10],
      [1,6,11],
      [11,2,1],
      [9,10,11],
      [7,8,9],
      [11,6,9],
      [7,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.641,-1.736],[-0.861,-4.366]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,3.13,0.72],[4.21,6.12,0.58],[7.02,8.92,0.58],[9.82,11.72,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.64,
    sill: true,
    ledge: 3.93,
    top: {"center":1.91,"width":2.75,"peak":15.03,"eave":12.49,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-405-amsterdam",
  name: "Herengracht 405",
  description: "De gevel aan de waterzijde is circa 3,83 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00553/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
