// Stettineiland 23 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247638",
  origin: [120359.19,489653.54],
  groundHeight: 42.558,
  groundSamplePoints: [[2.874,2.403],[3.681,3.075]],
  groundNapM: -0.432,
  parts: [
  {
    vertices: [
      [-5.391,2.741,-0.55],
      [-1.721,5.811,-0.55],
      [5.395,-2.726,-0.55],
      [1.721,-5.791,-0.55],
      [3.426,-0.365,-0.55],
      [-0.306,-3.361,-0.55],
      [-2.888,-0.263,-0.55],
      [0.779,2.811,-0.55],
      [-5.391,2.741,10.193],
      [-2.888,-0.263,13.746],
      [-0.306,-3.361,8.087],
      [-0.306,-3.361,10.184],
      [-1.721,5.811,10.212],
      [0.779,2.811,13.762],
      [1.721,-5.791,8.172],
      [5.395,-2.726,8.197],
      [3.426,-0.365,8.114],
      [3.426,-0.365,10.112],
    ],
    faces: [
      [7,0,1],
      [3,4,2],
      [4,3,5],
      [0,7,6],
      [4,5,7],
      [6,7,5],
      [8,0,6],
      [6,9,8],
      [10,6,5],
      [10,11,9],
      [6,10,9],
      [0,8,1],
      [12,1,8],
      [1,12,7],
      [13,7,12],
      [10,5,3],
      [3,14,10],
      [14,3,2],
      [2,15,14],
      [17,10,16],
      [10,17,11],
      [7,13,16],
      [16,4,7],
      [17,16,13],
      [4,16,2],
      [15,2,16],
      [8,9,13],
      [13,12,8],
      [9,11,13],
      [17,13,11],
      [10,14,16],
      [15,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.72,5.807],[-5.39,2.737]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.33,0.72],[4.52,6.76,0.65],[7.77,10.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.64,
    sill: false,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-23-amsterdam",
  name: "Stettineiland 23",
  description: "De gevel aan de waterzijde is circa 4,78 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_54_42_00123/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
