// Singel 71 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175184",
  origin: [121276.7,487736.48],
  groundHeight: 43.729,
  groundSamplePoints: [[-3.751,3.191],[-4.225,2.561],[-3.278,3.821],[-4.591,3.822]],
  groundNapM: 0.739,
  parts: [
  {
    vertices: [
      [-1.724,3.626,-0.55],
      [3.632,-1.113,-0.55],
      [1.672,-3.645,-0.55],
      [-3.618,1.106,-0.55],
      [-1.758,3.555,-0.55],
      [-0.069,2.162,-0.55],
      [2.613,-2.429,-0.55],
      [-2.148,-0.215,-0.55],
      [-1.758,3.555,11.032],
      [-3.618,1.106,10.951],
      [-1.724,3.626,11.035],
      [-2.148,-0.215,8.856],
      [-2.148,-0.215,10.853],
      [-1.072,1.016,11.513],
      [-1.072,1.016,10.89],
      [-1.328,0.723,10.882],
      [3.632,-1.113,9.047],
      [-0.069,2.162,9.223],
      [-0.069,2.162,10.926],
      [-0.803,1.323,10.9],
      [1.672,-3.645,9.051],
      [2.613,-2.429,11.541],
    ],
    faces: [
      [6,5,1],
      [6,2,7],
      [5,3,4],
      [5,4,0],
      [5,6,7],
      [3,5,7],
      [9,4,3],
      [4,9,8],
      [8,0,4],
      [0,8,10],
      [11,3,7],
      [11,12,9],
      [3,11,9],
      [13,14,15],
      [11,15,12],
      [5,17,16],
      [16,1,5],
      [18,19,17],
      [14,13,19],
      [11,7,2],
      [2,20,11],
      [1,16,6],
      [21,6,16],
      [0,10,17],
      [17,5,0],
      [18,17,10],
      [6,21,20],
      [20,2,6],
      [19,13,21],
      [16,17,21],
      [19,21,17],
      [14,19,8],
      [12,15,9],
      [8,9,14],
      [18,10,8],
      [15,14,9],
      [18,8,19],
      [20,21,13],
      [20,15,11],
      [15,20,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.725,3.64],[-3.62,1.12]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.15,0.72],[4.23,5.74,0.58],[6.64,8.15,0.58],[9.05,10.56,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 10.92,
    sill: true,
    ledge: 3.39,
  },
];

await canalBuilding(survey, facades, {
  slug: "singel-71-amsterdam",
  name: "Singel 71",
  description: "De gevel aan de waterzijde is circa 3,15 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/kempkes/Job_20250120_0926_Track07_Sphere_00007/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
