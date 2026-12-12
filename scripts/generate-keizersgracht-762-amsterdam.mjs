// Keizersgracht 762 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178801",
  origin: [121683.52,486292.37],
  groundHeight: 44.259,
  groundSamplePoints: [[-0.957,3.465],[-2.305,3.024],[0.391,3.905],[-1.283,4.463]],
  groundNapM: 1.269,
  parts: [
  {
    vertices: [
      [-3.233,1.301,-0.55],
      [2.159,3.063,-0.55],
      [3.193,-1.579,-0.55],
      [-2.326,-2.835,-0.55],
      [-3.048,0.457,-0.55],
      [2.417,1.903,-0.55],
      [2.605,1.059,-0.55],
      [-2.879,-0.313,-0.55],
      [-3.233,1.301,12.113],
      [-3.048,0.457,12.2],
      [-2.879,-0.313,13.98],
      [2.159,3.063,11.901],
      [2.417,1.903,12.02],
      [-2.326,-2.835,9.851],
      [3.193,-1.579,9.652],
      [2.605,1.059,13.972],
    ],
    faces: [
      [5,0,1],
      [7,2,3],
      [0,5,4],
      [2,7,6],
      [6,4,5],
      [4,6,7],
      [8,0,4],
      [4,9,8],
      [9,4,7],
      [7,10,9],
      [0,8,11],
      [11,1,0],
      [1,11,5],
      [12,5,11],
      [14,3,2],
      [3,14,13],
      [13,7,3],
      [7,13,10],
      [5,12,6],
      [15,6,12],
      [6,15,14],
      [14,2,6],
      [8,9,12],
      [12,11,8],
      [9,10,12],
      [15,12,10],
      [13,15,10],
      [15,13,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.158,3.062],[-3.234,1.301]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.34,0.72],[5.42,7.92,0.58],[8.82,11.31,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 11.95,
    sill: true,
    ledge: 4.86,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-762-amsterdam",
  name: "Keizersgracht 762",
  description: "De gevel aan de waterzijde is circa 5,67 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00868/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
