// Keizersgracht 159 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176423",
  origin: [120881.55,487588.65],
  groundHeight: 44.439,
  groundSamplePoints: [[-3.538,1.979],[-4.59,0.078],[-2.485,3.881],[-4.456,2.488]],
  groundNapM: 1.449,
  courts: 0,
  parts: [
  {
    vertices: [
      [0.174,-5.117,-0.55],
      [-4.461,-2.47,-0.55],
      [-0.251,5.137,-0.55],
      [4.489,2.436,-0.55],
      [1.956,3.88,-0.55],
      [3.364,0.467,-0.55],
      [-1.062,-4.412,-0.55],
      [-2.208,-3.758,-0.55],
      [-2.208,-3.758,17.657],
      [-1.062,-4.412,15.443],
      [4.489,2.436,13.042],
      [1.956,3.88,17.935],
      [3.364,0.467,13.045],
      [-0.251,5.137,13.56],
      [-4.461,-2.47,13.186],
      [3.364,0.467,15.558],
      [1.609,0.145,15.337],
      [0.174,-5.117,15.699],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [4,7,1],
      [1,2,4],
      [7,5,6],
      [5,7,4],
      [9,7,6],
      [7,9,8],
      [4,11,10],
      [10,3,4],
      [3,10,5],
      [12,5,10],
      [14,2,1],
      [2,14,13],
      [14,1,7],
      [7,8,14],
      [12,16,15],
      [2,13,4],
      [11,4,13],
      [9,6,0],
      [0,17,9],
      [12,15,17],
      [0,5,12],
      [12,17,0],
      [14,11,13],
      [11,14,8],
      [16,9,17],
      [17,15,16],
      [12,10,16],
      [8,9,16],
      [11,16,10],
      [11,8,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.251,5.129],[-4.462,-2.478]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.25,3.07,0.72],[4.54,6.86,0.65],[7.74,10.06,0.65],[10.94,13.26,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.13,
    sill: false,
    ledge: 3.87,
  },
  {
    line: [[4.489,2.429],[-0.251,5.129]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.72,0.65],[3.91,5.61,0.65],[6.62,8.33,0.65],[9.34,11.04,0.65],[12.05,13.76,0.65]],
    depth: 0.26,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "keizersgracht-159-amsterdam",
  name: "Keizersgracht 159",
  description: "De gevel aan de waterzijde is circa 8,69 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_01506/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
