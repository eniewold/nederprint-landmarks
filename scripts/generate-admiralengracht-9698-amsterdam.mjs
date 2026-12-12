// Admiralengracht 96–98 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012123837",
  origin: [118957.96,486816.78],
  groundHeight: 43.465,
  groundSamplePoints: [[-5.995,-1.086],[-6.299,0.604],[-5.69,-2.776],[-7.028,-1.272]],
  groundNapM: 0.475,
  parts: [
  {
    vertices: [
      [-5.276,2.524,-0.55],
      [4.043,4.211,-0.55],
      [5.269,-2.549,-0.55],
      [-4.057,-4.236,-0.55],
      [3.781,-2.818,-0.55],
      [2.564,3.944,-0.55],
      [2.564,3.944,15.13],
      [-5.276,2.524,15.308],
      [4.043,4.211,12.672],
      [5.269,-2.549,12.62],
      [-4.057,-4.236,15.269],
      [3.781,-2.818,15.091],
    ],
    faces: [
      [4,3,0],
      [4,5,1],
      [1,2,4],
      [5,4,0],
      [0,7,6],
      [6,5,0],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [10,0,3],
      [0,10,7],
      [11,3,4],
      [3,11,10],
      [9,4,2],
      [4,9,11],
      [6,7,11],
      [10,11,7],
      [8,6,9],
      [11,9,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.275,2.534],[-4.057,-4.227]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.88,0.72],[4.07,5.94,0.65],[6.95,8.83,0.65],[9.84,11.71,0.65],[12.72,14.59,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.23,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-9698-amsterdam",
  name: "Admiralengracht 96–98",
  description: "De gevel aan de waterzijde is circa 6,87 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01196/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
