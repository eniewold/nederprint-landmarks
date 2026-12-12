// Keizersgracht 763 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182817",
  origin: [121860.0,486406.25],
  groundHeight: 43.874,
  groundSamplePoints: [[2.119,-6.61],[3.116,-6.312],[2.42,-7.616],[3.417,-7.318]],
  groundNapM: 0.884,
  parts: [
  {
    vertices: [
      [-0.262,-5.924,-0.55],
      [-3.902,5.668,-0.55],
      [-2.544,6.085,-0.55],
      [-2.008,4.553,-0.55],
      [0.605,5.355,-0.55],
      [3.727,-4.732,-0.55],
      [-1.135,4.821,-0.55],
      [2.082,-5.223,-0.55],
      [-2.008,4.553,13.887],
      [-2.544,6.085,13.833],
      [-1.135,4.821,15.373],
      [-3.902,5.668,11.523],
      [-0.262,-5.924,11.29],
      [0.605,5.355,12.457],
      [3.727,-4.732,12.52],
      [2.082,-5.223,15.268],
    ],
    faces: [
      [3,1,2],
      [7,6,4],
      [4,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [2,9,3],
      [8,3,9],
      [3,8,6],
      [10,6,8],
      [12,1,0],
      [1,12,11],
      [1,11,2],
      [9,2,11],
      [6,10,13],
      [13,4,6],
      [4,13,5],
      [14,5,13],
      [12,0,7],
      [7,15,12],
      [14,7,5],
      [7,14,15],
      [8,15,10],
      [8,9,11],
      [15,8,12],
      [8,11,12],
      [13,10,14],
      [15,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.262,-5.913],[3.726,-4.72]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.45,0.72],[4.53,6.46,0.58],[7.36,9.28,0.58],[10.18,12.11,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.75,
    sill: true,
    ledge: 3.97,
    top: {"center":2.08,"width":3.08,"peak":15.21,"eave":12.6,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-763-amsterdam",
  name: "Keizersgracht 763",
  description: "De gevel aan de waterzijde is circa 4,16 m breed met tuitgevel. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00974/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
