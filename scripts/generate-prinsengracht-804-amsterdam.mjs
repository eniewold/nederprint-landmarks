// Prinsengracht 804 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178525",
  origin: [121726.54,486103.64],
  groundHeight: 44.273,
  groundSamplePoints: [[-1.397,6.539],[-2.464,6.271],[-1.653,7.558],[-0.586,7.826]],
  groundNapM: 1.283,
  parts: [
  {
    vertices: [
      [0.853,-3.773,-0.55],
      [1.443,-6.489,-0.55],
      [-0.992,-7.014,-0.55],
      [-0.581,-6.521,-0.55],
      [-3.202,4.695,-0.55],
      [1.066,5.767,-0.55],
      [3.176,-3.266,-0.55],
      [1.175,-5.254,-0.55],
      [-1.235,-3.724,-0.55],
      [1.066,5.767,14.684],
      [-3.202,4.695,14.676],
      [0.155,-3.427,14.672],
      [0.155,-3.427,10.292],
      [1.175,-5.254,10.373],
      [1.175,-5.254,14.672],
      [0.853,-3.773,14.673],
      [3.176,-3.266,14.677],
      [-0.581,-6.521,10.432],
      [-0.992,-7.014,10.455],
      [1.443,-6.489,10.428],
      [-1.235,-3.724,10.307],
      [-1.235,-3.724,14.669],
    ],
    faces: [
      [3,1,2],
      [0,8,4],
      [0,5,6],
      [1,3,7],
      [5,0,4],
      [8,7,3],
      [7,8,0],
      [4,10,5],
      [9,5,10],
      [11,12,13],
      [13,14,11],
      [0,15,13],
      [13,7,0],
      [14,13,15],
      [5,9,16],
      [16,6,5],
      [17,3,2],
      [2,18,17],
      [19,2,1],
      [2,19,18],
      [15,0,6],
      [6,16,15],
      [20,4,8],
      [20,21,10],
      [4,20,10],
      [11,20,12],
      [20,11,21],
      [20,8,3],
      [3,17,20],
      [7,13,1],
      [19,1,13],
      [9,10,11],
      [15,16,11],
      [11,14,15],
      [21,11,10],
      [9,11,16],
      [17,18,19],
      [12,20,13],
      [19,13,17],
      [17,13,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.066,5.766],[-3.203,4.694]],
    margin: 0.24,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.76,0.72],[3.95,5.71,0.65],[6.72,8.47,0.65],[9.48,11.23,0.65],[12.24,14.0,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.64,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-804-amsterdam",
  name: "Prinsengracht 804",
  description: "De gevel aan de waterzijde is circa 4,4 m breed met een uitstekende daklijst. Het model heeft 1 vensteras en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_01378/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
