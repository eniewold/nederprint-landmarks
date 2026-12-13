// Sint Olofspoort 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178065",
  origin: [121820.87,487713.71],
  groundHeight: 45.347,
  groundSamplePoints: [[-2.596,3.839],[-1.468,4.469],[-3.725,3.209],[-3.108,4.756]],
  groundNapM: 2.357,
  parts: [
  {
    vertices: [
      [-0.768,-3.949,-0.55],
      [-4.195,1.402,-0.55],
      [0.319,3.923,-0.55],
      [1.125,2.846,-0.55],
      [4.52,-1.038,-0.55],
      [1.728,-2.575,-0.55],
      [-1.783,2.749,-0.55],
      [-0.768,-3.949,10.533],
      [1.728,-2.575,14.514],
      [0.319,3.923,10.414],
      [-1.783,2.749,14.026],
      [1.125,2.846,10.395],
      [-4.195,1.402,10.166],
      [4.52,-1.038,9.736],
    ],
    faces: [
      [6,5,0],
      [0,1,6],
      [6,2,3],
      [5,3,4],
      [5,6,3],
      [7,0,5],
      [5,8,7],
      [6,10,9],
      [9,2,6],
      [2,9,11],
      [11,3,2],
      [1,12,6],
      [10,6,12],
      [3,11,13],
      [13,4,3],
      [12,1,0],
      [0,7,12],
      [13,5,4],
      [5,13,8],
      [12,7,8],
      [8,10,12],
      [9,10,11],
      [8,13,10],
      [11,10,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.319,3.92],[-4.195,1.4]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.11,0.562],[5.19,7.45,0.562],[8.35,10.61,0.562]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.25,
    sill: true,
    ledge: 4.63,
    top: {"center":2.58,"width":4.09,"peak":13.79,"eave":11.1,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "sint-olofspoort-1-amsterdam",
  name: "Sint Olofspoort 1 (Amsterdam)",
  description: "Sint Olofspoort 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_08-04-10_03790/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000005018?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
