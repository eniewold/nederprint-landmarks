// Mauritsstraat 2–20 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122901",
  origin: [122247.99,485775.41],
  groundHeight: 43.497,
  groundSamplePoints: [[2.94,6.926],[1.432,6.458],[4.448,7.394],[2.629,7.929]],
  groundNapM: 0.507,
  parts: [
  {
    vertices: [
      [8.983,-1.942,-0.55],
      [-6.324,-6.67,-0.55],
      [-8.952,1.837,-0.55],
      [-2.928,3.7,-0.55],
      [-3.068,4.16,-0.55],
      [0.178,5.165,-0.55],
      [0.322,4.696,-0.55],
      [6.354,6.567,-0.55],
      [0.322,4.696,15.669],
      [0.178,5.165,15.672],
      [6.354,6.567,15.671],
      [-3.068,4.16,15.671],
      [-2.928,3.7,15.668],
      [-6.324,-6.67,15.61],
      [8.983,-1.942,15.615],
      [-8.952,1.837,15.666],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [6,7,0],
      [6,1,3],
      [4,6,3],
      [1,6,0],
      [5,9,8],
      [8,6,5],
      [6,8,7],
      [10,7,8],
      [12,4,3],
      [4,12,11],
      [4,11,5],
      [9,5,11],
      [13,1,0],
      [0,14,13],
      [2,15,3],
      [12,3,15],
      [13,2,1],
      [2,13,15],
      [7,10,14],
      [14,0,7],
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
    line: [[6.318,6.56],[-8.906,1.838]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,2.96,0.72],[4.15,6.1,0.65],[7.11,9.06,0.65],[10.07,12.02,0.65],[13.03,14.99,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.63,
    sill: false,
    ledge: 3.48,
    step: 0.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritsstraat-220-amsterdam",
  name: "Mauritsstraat 2–20",
  description: "De gevel aan de waterzijde is circa 15,94 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-20_12-01-53_00695/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
