// Prinsengracht 280 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173901",
  origin: [120618.01,487102.83],
  groundHeight: 43.446,
  groundSamplePoints: [[7.972,2.348],[8.099,4.069],[7.845,0.627],[9.019,2.271]],
  groundNapM: 0.456,
  parts: [
  {
    vertices: [
      [-7.883,-0.128,-0.55],
      [6.882,5.905,-0.55],
      [6.373,-0.979,-0.55],
      [-5.756,-5.335,-0.55],
      [6.538,1.261,-0.55],
      [-6.427,-3.693,-0.55],
      [-6.911,-2.508,-0.55],
      [6.638,2.617,-0.55],
      [6.373,-0.979,13.02],
      [6.538,1.261,13.0],
      [-6.427,-3.693,12.793],
      [-5.756,-5.335,12.824],
      [6.882,5.905,10.728],
      [-7.883,-0.128,11.062],
      [6.638,2.617,14.381],
      [-6.911,-2.508,14.217],
    ],
    faces: [
      [5,2,3],
      [4,0,7],
      [7,0,1],
      [6,2,5],
      [0,4,6],
      [2,6,4],
      [4,9,2],
      [8,2,9],
      [10,5,3],
      [3,11,10],
      [0,13,12],
      [12,1,0],
      [1,12,7],
      [14,7,12],
      [11,3,2],
      [2,8,11],
      [10,6,5],
      [6,10,15],
      [13,0,6],
      [6,15,13],
      [7,14,9],
      [9,4,7],
      [9,10,8],
      [11,8,10],
      [12,13,15],
      [15,14,12],
      [10,14,15],
      [14,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.371,-0.995],[6.88,5.89]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.29,0.72],[5.37,7.81,0.58],[8.71,11.15,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.79,
    sill: true,
    ledge: 4.81,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-280-amsterdam",
  name: "Prinsengracht 280",
  description: "De gevel aan de waterzijde is circa 6,9 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03369/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
