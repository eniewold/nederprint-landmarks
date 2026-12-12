// Entrepotdok 59 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181164",
  origin: [122910.28,486810.72],
  groundHeight: 43.828,
  groundSamplePoints: [[-3.361,-5.822],[-2.14,-6.526],[-4.582,-5.119],[-3.885,-6.732]],
  groundNapM: 0.838,
  parts: [
  {
    vertices: [
      [0.239,6.052,-0.55],
      [5.123,3.24,-0.55],
      [-0.248,-6.06,-0.55],
      [-5.132,-3.247,-0.55],
      [3.436,0.319,-0.55],
      [1.551,-2.945,-0.55],
      [1.052,-3.811,-0.55],
      [-3.859,-1.045,-0.55],
      [-3.381,-0.216,-0.55],
      [-1.75,2.608,-0.55],
      [1.551,-2.945,17.421],
      [3.436,0.319,14.99],
      [3.436,0.319,17.342],
      [1.052,-3.811,18.966],
      [-3.381,-0.216,17.419],
      [-3.859,-1.045,18.898],
      [-1.75,2.608,15.03],
      [-1.75,2.608,17.35],
      [5.123,3.24,14.928],
      [0.239,6.052,14.957],
      [-5.132,-3.247,15.229],
      [-0.248,-6.06,15.218],
    ],
    faces: [
      [7,6,2],
      [2,3,7],
      [5,8,9],
      [4,0,1],
      [8,5,6],
      [6,7,8],
      [0,4,9],
      [5,9,4],
      [11,12,10],
      [5,4,11],
      [11,10,5],
      [5,10,6],
      [13,6,10],
      [14,8,7],
      [7,15,14],
      [16,17,12],
      [12,11,16],
      [0,19,18],
      [18,1,0],
      [21,3,2],
      [3,21,20],
      [20,7,3],
      [7,20,15],
      [6,13,21],
      [21,2,6],
      [16,9,8],
      [16,14,17],
      [14,16,8],
      [19,0,9],
      [9,16,19],
      [1,18,4],
      [11,4,18],
      [21,13,15],
      [15,20,21],
      [12,17,10],
      [14,10,17],
      [15,13,14],
      [10,14,13],
      [19,16,11],
      [11,18,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.129,-3.246],[-0.245,-6.059]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,6.23,0.65],[7.24,9.26,0.65],[10.27,12.28,0.65],[13.29,15.31,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.95,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "entrepotdok-59-amsterdam",
  name: "Entrepotdok 59",
  description: "De gevel aan de waterzijde is circa 5,64 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_06-21-49_01776/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
