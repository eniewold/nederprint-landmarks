// Admiralengracht 92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100782",
  origin: [118961.71,486796.35],
  groundHeight: 43.502,
  groundSamplePoints: [[-6.084,-0.963],[-5.777,-2.665],[-6.391,0.739],[-7.117,-1.149]],
  groundNapM: 0.512,
  parts: [
  {
    vertices: [
      [5.299,-2.983,-0.55],
      [-4.141,-4.136,-0.55],
      [-5.369,2.671,-0.55],
      [3.969,4.363,-0.55],
      [2.438,4.085,-0.55],
      [3.686,-3.181,-0.55],
      [3.969,4.363,12.553],
      [2.438,4.085,15.041],
      [-5.369,2.671,15.275],
      [-4.141,-4.136,15.303],
      [5.299,-2.983,12.477],
      [3.686,-3.181,15.074],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [4,7,6],
      [6,3,4],
      [8,2,1],
      [1,9,8],
      [2,8,7],
      [7,4,2],
      [3,6,10],
      [10,0,3],
      [11,1,5],
      [1,11,9],
      [10,5,0],
      [5,10,11],
      [7,8,9],
      [9,11,7],
      [6,7,10],
      [11,10,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.369,2.681],[-4.141,-4.127]],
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
  slug: "admiralengracht-92-amsterdam",
  name: "Admiralengracht 92",
  description: "De gevel aan de waterzijde is circa 6,92 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01192/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
