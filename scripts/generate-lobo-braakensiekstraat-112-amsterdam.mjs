// Lobo-Braakensiekstraat 112 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012076378",
  origin: [116386.26,485245.46],
  groundHeight: 42.368,
  groundSamplePoints: [[-5.49,-0.489],[-5.46,-2.738],[-5.521,1.761],[-6.54,-0.503]],
  groundNapM: -0.622,
  parts: [
  {
    vertices: [
      [3.83,-4.879,-0.55],
      [-4.079,-4.974,-0.55],
      [-4.201,4.026,-0.55],
      [0.751,6.087,-0.55],
      [3.7,6.121,-0.55],
      [0.775,4.124,-0.55],
      [3.72,4.389,-0.55],
      [0.751,6.087,2.536],
      [0.775,4.124,2.598],
      [3.72,4.389,5.851],
      [3.72,4.389,2.604],
      [0.775,4.124,5.878],
      [3.7,6.121,2.548],
      [-4.201,4.026,5.919],
      [-4.079,-4.974,6.001],
      [3.83,-4.879,5.935],
    ],
    faces: [
      [6,3,4],
      [5,0,1],
      [1,2,5],
      [3,6,5],
      [0,5,6],
      [7,3,5],
      [5,8,7],
      [8,11,9],
      [9,10,8],
      [4,12,6],
      [10,6,12],
      [3,7,4],
      [12,4,7],
      [2,13,8],
      [8,5,2],
      [11,8,13],
      [13,2,1],
      [1,14,13],
      [10,9,15],
      [0,6,10],
      [10,15,0],
      [15,1,0],
      [1,15,14],
      [8,10,7],
      [12,7,10],
      [11,13,14],
      [15,9,11],
      [11,14,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.201,4.029],[-4.08,-4.97]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.67,0.72],[3.86,5.25,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 5.89,
    sill: false,
    ledge: 3.19,
  },
];

await canalBuilding(survey, facades, {
  slug: "lobo-braakensiekstraat-112-amsterdam",
  name: "Lobo-Braakensiekstraat 112",
  description: "De gevel aan de waterzijde is circa 9,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_07_36_34_00986/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
