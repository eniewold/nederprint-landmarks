// Zwanebloemlaan 56 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012079231",
  origin: [128036.95,485391.26],
  groundHeight: 43.904,
  groundSamplePoints: [[4.512,5.13],[3.554,5.972],[5.47,4.289],[5.205,5.919]],
  groundNapM: 0.914,
  parts: [
  {
    vertices: [
      [1.705,5.797,-0.55],
      [5.536,2.43,-0.55],
      [-1.706,-5.809,-0.55],
      [-5.539,-2.445,-0.55],
      [1.025,-2.703,-0.55],
      [-1.072,2.637,-0.55],
      [0.633,2.537,8.745],
      [0.633,2.537,5.89],
      [0.518,1.751,5.882],
      [0.518,1.751,8.734],
      [5.536,2.43,8.563],
      [1.705,5.797,8.769],
      [-1.072,2.637,5.879],
      [-5.539,-2.445,5.801],
      [-1.706,-5.809,5.797],
      [-0.538,-1.038,5.849],
      [-0.538,-1.038,8.719],
      [-1.072,2.637,8.81],
      [1.025,-2.703,5.844],
      [1.025,-2.703,8.629],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [9,7,8],
      [7,9,6],
      [0,11,10],
      [10,1,0],
      [13,5,3],
      [5,13,12],
      [14,3,2],
      [3,14,13],
      [16,8,15],
      [8,16,9],
      [12,0,5],
      [12,17,11],
      [0,12,11],
      [19,15,18],
      [15,19,16],
      [6,12,7],
      [12,6,17],
      [4,18,14],
      [14,2,4],
      [1,10,18],
      [18,4,1],
      [19,18,10],
      [12,13,15],
      [8,7,12],
      [14,18,15],
      [15,8,12],
      [14,15,13],
      [9,16,19],
      [11,17,6],
      [19,10,9],
      [6,9,10],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.536,2.433],[1.705,5.8]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.64,0.72],[3.83,5.38,0.65],[6.39,7.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.57,
    sill: false,
    ledge: 3.16,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-56-amsterdam",
  name: "Zwanebloemlaan 56",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00855/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
