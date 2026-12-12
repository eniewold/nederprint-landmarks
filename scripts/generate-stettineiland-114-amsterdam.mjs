// Stettineiland 114 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249593",
  origin: [120577.32,489807.4],
  groundHeight: 42.782,
  groundSamplePoints: [[2.87,2.404],[-2.878,-2.41]],
  groundNapM: -0.208,
  courts: 0,
  parts: [
  {
    vertices: [
      [5.388,-2.704,-0.55],
      [1.71,-5.784,-0.55],
      [-5.396,2.703,-0.55],
      [-1.719,5.784,-0.55],
      [-0.142,3.9,-0.55],
      [-3.65,0.617,-0.55],
      [2.82,0.364,-0.55],
      [-0.866,-2.708,-0.55],
      [-0.866,-2.708,13.56],
      [1.71,-5.784,9.945],
      [-3.65,0.617,9.74],
      [-3.65,0.617,7.992],
      [-1.719,5.784,7.961],
      [-5.396,2.703,8.105],
      [-0.142,3.9,7.858],
      [5.388,-2.704,9.972],
      [2.82,0.364,13.577],
      [-0.142,3.9,9.512],
    ],
    faces: [
      [1,6,0],
      [6,1,7],
      [4,5,2],
      [2,3,4],
      [5,6,7],
      [6,5,4],
      [9,7,1],
      [7,9,8],
      [11,5,7],
      [11,8,10],
      [8,11,7],
      [2,13,12],
      [12,3,2],
      [3,12,14],
      [14,4,3],
      [9,1,0],
      [0,15,9],
      [6,16,15],
      [15,0,6],
      [11,2,5],
      [2,11,13],
      [11,10,17],
      [17,14,11],
      [14,17,16],
      [6,4,14],
      [14,16,6],
      [8,9,16],
      [15,16,9],
      [12,13,14],
      [11,14,13],
      [10,8,16],
      [16,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.71,-5.786],[5.389,-2.706]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.59,0.65],[7.6,9.75,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.39,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-114-amsterdam",
  name: "Stettineiland 114",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00990/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
