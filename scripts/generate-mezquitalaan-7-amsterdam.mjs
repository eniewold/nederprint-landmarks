// Mezquitalaan 7 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012105377",
  origin: [117244.46,487024.85],
  groundHeight: 42.29,
  groundSamplePoints: [[-0.755,6.764],[-2.022,6.621],[0.512,6.908],[-0.873,7.808]],
  groundNapM: -0.7,
  parts: [
  {
    vertices: [
      [3.156,-5.173,-0.55],
      [-1.911,-5.749,-0.55],
      [-3.136,5.147,-0.55],
      [-2.529,5.216,-0.55],
      [-2.544,5.345,-0.55],
      [-0.855,5.536,-0.55],
      [-0.841,5.407,-0.55],
      [1.932,5.721,-0.55],
      [-0.841,5.407,8.29],
      [-0.855,5.536,8.289],
      [1.932,5.721,8.295],
      [-2.544,5.345,8.286],
      [-2.529,5.216,8.287],
      [-1.911,-5.749,8.393],
      [3.156,-5.173,8.402],
      [-3.136,5.147,8.286],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [6,1,3],
      [4,6,3],
      [1,6,0],
      [5,9,6],
      [8,6,9],
      [6,8,7],
      [10,7,8],
      [11,4,3],
      [3,12,11],
      [4,11,5],
      [9,5,11],
      [13,1,0],
      [0,14,13],
      [2,15,3],
      [12,3,15],
      [15,2,1],
      [1,13,15],
      [7,10,0],
      [14,0,10],
      [15,13,12],
      [9,11,8],
      [14,10,8],
      [12,13,8],
      [12,8,11],
      [14,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.931,5.71],[-3.137,5.136]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.13,0.72],[5.32,7.89,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.25,
    sill: false,
    ledge: 4.37,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-7-amsterdam",
  name: "Mezquitalaan 7",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00872/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
