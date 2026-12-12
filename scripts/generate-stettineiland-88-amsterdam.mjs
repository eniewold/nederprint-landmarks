// Stettineiland 88 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249606",
  origin: [120516.4,489756.45],
  groundHeight: 42.559,
  groundSamplePoints: [[6.179,-5.177],[-3.224,-2.699]],
  groundNapM: -0.431,
  parts: [
  {
    vertices: [
      [-5.739,2.416,-0.55],
      [-1.369,6.072,-0.55],
      [5.732,-2.419,-0.55],
      [1.362,-6.073,-0.55],
      [-3.999,0.334,-0.55],
      [-0.172,4.639,-0.55],
      [3.158,0.658,-0.55],
      [-1.212,-2.997,-0.55],
      [-5.739,2.416,8.406],
      [-3.999,0.334,8.043],
      [-0.74,2.839,10.138],
      [-0.74,2.839,7.977],
      [-3.999,0.334,9.976],
      [-1.369,6.072,8.346],
      [1.362,-6.073,10.154],
      [5.732,-2.419,10.174],
      [3.158,0.658,13.808],
      [-1.212,-2.997,13.788],
      [-0.172,4.639,9.252],
      [-0.172,4.639,8.096],
    ],
    faces: [
      [5,0,1],
      [6,2,3],
      [0,5,4],
      [7,6,3],
      [6,4,5],
      [4,6,7],
      [9,0,4],
      [0,9,8],
      [9,12,11],
      [10,11,12],
      [0,8,13],
      [13,1,0],
      [14,3,2],
      [2,15,14],
      [6,16,15],
      [15,2,6],
      [14,7,3],
      [7,14,17],
      [18,19,11],
      [11,10,18],
      [1,13,19],
      [19,5,1],
      [9,4,7],
      [9,17,12],
      [17,9,7],
      [19,18,16],
      [6,5,19],
      [19,16,6],
      [15,16,14],
      [17,14,16],
      [9,11,8],
      [13,8,11],
      [19,13,11],
      [12,17,10],
      [16,18,10],
      [16,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.362,-6.077],[5.732,-2.422]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.32,0.72],[4.51,6.73,0.65],[7.74,9.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.6,
    sill: false,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-88-amsterdam",
  name: "Stettineiland 88",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00980/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
