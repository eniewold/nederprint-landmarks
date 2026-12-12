// Admiralengracht 96 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012147269",
  origin: [118959.18,486810.02],
  groundHeight: 43.479,
  groundSamplePoints: [[-5.996,-1.087],[-6.301,0.603],[-5.691,-2.777],[-7.029,-1.273]],
  groundNapM: 0.489,
  parts: [
  {
    vertices: [
      [-5.277,2.524,-0.55],
      [4.049,4.211,-0.55],
      [5.273,-2.549,-0.55],
      [-4.059,-4.239,-0.55],
      [3.734,-2.827,-0.55],
      [2.557,3.941,-0.55],
      [2.557,3.941,15.082],
      [-5.277,2.524,15.274],
      [4.049,4.211,12.612],
      [5.273,-2.549,12.552],
      [-4.059,-4.239,15.292],
      [3.734,-2.827,15.101],
    ],
    faces: [
      [4,3,0],
      [2,5,1],
      [5,2,4],
      [5,4,0],
      [0,7,6],
      [6,5,0],
      [5,6,8],
      [8,1,5],
      [1,8,9],
      [9,2,1],
      [7,0,3],
      [3,10,7],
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
    line: [[-5.277,2.533],[-4.058,-4.228]],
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
  slug: "admiralengracht-96-amsterdam",
  name: "Admiralengracht 96",
  description: "De gevel aan de waterzijde is circa 6,87 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-19-21_01194/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
