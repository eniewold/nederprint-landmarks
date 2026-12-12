// Prinsengracht 806 · pand 178524 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178524",
  origin: [121737.71,486109.98],
  groundHeight: 44.384,
  groundSamplePoints: [[-1.469,3.343],[-3.814,2.655],[0.877,4.031],[-1.764,4.35]],
  groundNapM: 1.394,
  parts: [
  {
    vertices: [
      [5.749,-0.905,-0.55],
      [-4.818,-3.442,-0.55],
      [-5.779,0.672,-0.55],
      [3.603,3.425,-0.55],
      [4.9,2.691,-0.55],
      [3.736,-1.388,-0.55],
      [-5.271,-1.504,-0.55],
      [4.403,2.973,-0.55],
      [-5.271,-1.504,17.176],
      [-4.818,-3.442,17.353],
      [-5.779,0.672,14.055],
      [3.603,3.425,13.797],
      [3.736,-1.388,17.359],
      [5.749,-0.905,14.277],
      [4.9,2.691,14.095],
      [4.403,2.973,14.701],
      [3.272,0.842,17.157],
    ],
    faces: [
      [5,1,6],
      [5,2,3],
      [5,7,4],
      [4,0,5],
      [2,5,6],
      [7,5,3],
      [8,6,1],
      [1,9,8],
      [10,2,6],
      [6,8,10],
      [2,10,11],
      [11,3,2],
      [13,5,0],
      [5,13,12],
      [4,14,0],
      [13,0,14],
      [3,11,7],
      [15,7,11],
      [7,15,14],
      [14,4,7],
      [9,1,5],
      [5,12,9],
      [10,8,11],
      [15,11,16],
      [16,11,8],
      [12,13,16],
      [15,16,14],
      [13,14,16],
      [16,8,12],
      [9,12,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.603,3.424],[-5.78,0.671]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.01,0.72],[5.09,7.43,0.58],[8.33,10.66,0.58],[11.56,13.9,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.54,
    sill: true,
    ledge: 4.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-806-12178524-amsterdam",
  name: "Prinsengracht 806 · pand 178524",
  description: "De gevel aan de waterzijde is circa 9,78 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01380/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
