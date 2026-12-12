// Westlandgracht 125 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012097308",
  origin: [118141.2,485024.49],
  groundHeight: 44.799,
  groundSamplePoints: [[-6.84,-0.025],[-6.845,1.5],[-6.835,-1.55],[-7.89,-0.028]],
  groundNapM: 1.809,
  parts: [
  {
    vertices: [
      [5.514,-3.043,-0.55],
      [-5.476,-3.079,-0.55],
      [-5.496,3.021,-0.55],
      [5.494,3.057,-0.55],
      [-2.199,3.031,-0.55],
      [0.838,3.041,-0.55],
      [1.312,-3.056,-0.55],
      [-2.217,-3.068,-0.55],
      [-5.496,3.021,12.824],
      [-5.476,-3.079,12.893],
      [-2.217,-3.068,17.2],
      [5.494,3.057,12.613],
      [0.838,3.041,12.634],
      [-2.199,3.031,17.182],
      [1.268,-2.738,15.19],
      [1.268,-2.738,12.751],
      [0.838,3.041,15.43],
      [1.308,-2.999,15.167],
      [1.308,-2.999,12.756],
      [5.514,-3.043,12.738],
      [1.312,-3.056,15.165],
      [1.312,-3.056,12.757],
    ],
    faces: [
      [7,2,4],
      [6,3,0],
      [2,7,1],
      [7,4,5],
      [3,6,5],
      [7,5,6],
      [8,2,1],
      [1,9,8],
      [9,1,7],
      [7,10,9],
      [5,12,11],
      [11,3,5],
      [2,8,4],
      [13,4,8],
      [12,16,14],
      [14,15,12],
      [4,13,12],
      [12,5,4],
      [16,12,13],
      [15,14,17],
      [17,18,15],
      [3,11,0],
      [19,0,11],
      [18,17,20],
      [20,21,18],
      [19,6,0],
      [6,19,21],
      [21,7,6],
      [21,20,10],
      [7,21,10],
      [12,15,11],
      [19,11,15],
      [18,21,19],
      [18,19,15],
      [9,13,8],
      [13,9,10],
      [16,13,14],
      [20,17,10],
      [10,14,13],
      [14,10,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.5,3.029],[-5.48,-3.07]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.91,0.72],[4.1,6.25,0.65],[7.48,9.64,0.65],[10.81,12.97,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.49,
    sill: false,
    ledge: 3.71,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-125-amsterdam",
  name: "Westlandgracht 125",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_09_07_51_00560/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
