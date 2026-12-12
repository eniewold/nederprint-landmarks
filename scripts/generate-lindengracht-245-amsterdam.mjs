// Lindengracht 245 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173172",
  origin: [120515.52,488073.12],
  groundHeight: 43.6,
  groundSamplePoints: [[-1.997,7.992],[-0.236,8.426],[-3.758,7.557],[-2.249,9.011]],
  groundNapM: 0.61,
  parts: [
  {
    vertices: [
      [-5.196,5.812,-0.55],
      [1.848,7.551,-0.55],
      [5.054,-6.318,-0.55],
      [-1.08,-7.736,-0.55],
      [-1.999,-3.766,-0.55],
      [-2.931,-3.981,-0.55],
      [4.257,-2.867,-0.55],
      [-1.65,-5.274,-0.55],
      [4.257,-2.867,12.918],
      [1.848,7.551,12.913],
      [-5.196,5.812,12.908],
      [-2.931,-3.981,12.913],
      [-1.999,-3.766,12.914],
      [5.054,-6.318,6.969],
      [4.257,-2.867,7.781],
      [-1.65,-5.274,12.914],
      [-1.65,-5.274,7.627],
      [-1.08,-7.736,7.047],
    ],
    faces: [
      [4,1,6],
      [7,2,3],
      [6,7,4],
      [4,5,0],
      [2,7,6],
      [1,4,0],
      [0,10,1],
      [9,1,10],
      [10,0,5],
      [5,11,10],
      [11,5,4],
      [4,12,11],
      [6,14,13],
      [13,2,6],
      [15,16,14],
      [14,8,15],
      [17,7,3],
      [7,17,16],
      [1,9,14],
      [14,6,1],
      [8,14,9],
      [13,3,2],
      [3,13,17],
      [16,4,7],
      [16,15,12],
      [4,16,12],
      [14,16,13],
      [17,13,16],
      [10,11,12],
      [8,9,12],
      [12,15,8],
      [10,12,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.848,7.55],[-5.195,5.812]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.03,0.72],[4.22,6.22,0.65],[7.23,9.22,0.65],[10.23,12.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.87,
    sill: false,
    ledge: 3.55,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-245-amsterdam",
  name: "Lindengracht 245",
  description: "De gevel aan de waterzijde is circa 7,25 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_01734/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
