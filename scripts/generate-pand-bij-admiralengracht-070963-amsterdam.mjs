// Pand bij Admiralengracht (070963) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012070963",
  origin: [118889.31,487186.27],
  groundHeight: 44.776,
  groundSamplePoints: [[-3.715,-0.664],[-4.092,1.462],[-3.337,-2.79],[-4.749,-0.847]],
  groundNapM: 1.786,
  parts: [
  {
    vertices: [
      [-3.139,3.818,-0.55],
      [1.456,4.633,-0.55],
      [3.294,-3.584,-0.55],
      [-1.63,-4.688,-0.55],
      [1.973,2.322,-0.55],
      [-2.505,0.24,-0.55],
      [-2.853,2.2,-0.55],
      [-3.139,3.818,13.36],
      [-2.853,2.2,13.376],
      [-2.853,2.2,14.441],
      [-2.406,2.213,13.386],
      [1.973,2.322,16.265],
      [1.973,2.322,13.481],
      [-2.406,2.213,16.257],
      [-2.097,0.405,13.404],
      [-2.097,0.405,16.266],
      [1.456,4.633,13.455],
      [-1.63,-4.688,16.289],
      [3.294,-3.584,16.294],
      [-2.505,0.24,14.431],
      [-2.505,0.24,16.266],
    ],
    faces: [
      [5,2,3],
      [4,6,1],
      [6,0,1],
      [2,5,4],
      [6,4,5],
      [7,0,6],
      [6,8,7],
      [9,10,8],
      [10,13,12],
      [11,12,13],
      [13,10,14],
      [14,15,13],
      [0,7,1],
      [16,1,7],
      [17,3,2],
      [2,18,17],
      [8,6,5],
      [8,19,9],
      [19,8,5],
      [1,16,4],
      [12,4,16],
      [19,20,15],
      [15,14,19],
      [19,5,3],
      [19,17,20],
      [17,19,3],
      [12,11,18],
      [2,4,12],
      [12,18,2],
      [7,8,10],
      [12,16,10],
      [7,10,16],
      [10,9,14],
      [19,14,9],
      [20,17,15],
      [11,13,15],
      [18,15,17],
      [18,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-3.14,3.824],[-1.631,-4.68]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.88,0.72],[4.07,5.94,0.65],[6.95,8.81,0.65],[9.82,11.69,0.65],[12.7,14.57,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.21,
    sill: false,
    ledge: 3.4,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-bij-admiralengracht-070963-amsterdam",
  name: "Pand bij Admiralengracht (070963)",
  description: "De gevel aan de waterzijde is circa 8,64 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00078/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
