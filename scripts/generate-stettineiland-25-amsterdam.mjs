// Stettineiland 25 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247637",
  origin: [120362.86,489656.61],
  groundHeight: 42.979,
  groundSamplePoints: [[2.867,2.396],[-2.87,-2.396]],
  groundNapM: -0.011,
  parts: [
  {
    vertices: [
      [-5.391,2.741,-0.55],
      [-1.736,5.797,-0.55],
      [5.397,-2.731,-0.55],
      [1.725,-5.796,-0.55],
      [3.413,-0.36,-0.55],
      [-0.036,-3.685,-0.55],
      [0.784,2.783,-0.55],
      [-2.894,-0.256,-0.55],
      [-1.736,5.797,9.759],
      [-5.391,2.741,9.788],
      [-2.894,-0.256,13.327],
      [0.784,2.783,13.324],
      [1.725,-5.796,7.942],
      [5.397,-2.731,7.604],
      [3.413,-0.36,9.696],
      [3.413,-0.36,7.648],
      [1.947,-1.463,9.77],
      [1.947,-1.463,7.779],
      [-0.036,-3.685,7.981],
      [-0.036,-3.685,9.374],
    ],
    faces: [
      [7,1,6],
      [5,4,2],
      [2,3,5],
      [1,7,0],
      [7,6,4],
      [4,5,7],
      [0,9,8],
      [8,1,0],
      [9,0,7],
      [7,10,9],
      [1,8,6],
      [11,6,8],
      [13,3,2],
      [3,13,12],
      [6,11,15],
      [15,4,6],
      [14,15,11],
      [14,17,15],
      [17,14,16],
      [4,15,13],
      [13,2,4],
      [18,7,5],
      [18,19,10],
      [7,18,10],
      [17,16,19],
      [19,18,17],
      [12,5,3],
      [5,12,18],
      [9,10,8],
      [11,8,10],
      [11,10,16],
      [16,14,11],
      [19,16,10],
      [15,17,13],
      [12,13,17],
      [18,12,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.736,5.794],[-5.39,2.737]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.19,0.72],[4.38,6.47,0.65],[7.48,9.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.21,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-25-amsterdam",
  name: "Stettineiland 25",
  description: "De gevel aan de waterzijde is circa 4,76 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00924/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
