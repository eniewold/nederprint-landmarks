// Stettineiland 31 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012247634",
  origin: [120375.11,489666.6],
  groundHeight: 42.589,
  groundSamplePoints: [[3.228,2.687],[-3.226,-2.69]],
  groundNapM: -0.401,
  parts: [
  {
    vertices: [
      [5.879,-2.601,-0.55],
      [1.493,-6.24,-0.55],
      [-5.871,2.595,-0.55],
      [-1.498,6.253,-0.55],
      [4.096,-0.461,-0.55],
      [-0.271,-4.123,-0.55],
      [1.011,3.241,-0.55],
      [-3.353,-0.426,-0.55],
      [-1.498,6.253,11.34],
      [-5.871,2.595,11.336],
      [1.011,3.241,14.919],
      [-3.353,-0.426,14.925],
      [-0.271,-4.123,7.873],
      [-0.271,-4.123,10.615],
      [1.493,-6.24,8.32],
      [5.879,-2.601,8.67],
      [4.096,-0.461,10.606],
      [4.096,-0.461,8.219],
    ],
    faces: [
      [2,3,6],
      [5,0,1],
      [4,7,6],
      [7,2,6],
      [0,5,4],
      [7,4,5],
      [2,9,3],
      [8,3,9],
      [3,8,6],
      [10,6,8],
      [12,7,5],
      [12,13,11],
      [7,12,11],
      [9,2,7],
      [7,11,9],
      [12,5,1],
      [1,14,12],
      [14,1,0],
      [0,15,14],
      [6,10,17],
      [17,4,6],
      [16,17,10],
      [13,12,17],
      [17,16,13],
      [4,17,0],
      [15,0,17],
      [8,9,10],
      [11,10,9],
      [10,11,16],
      [13,16,11],
      [12,14,15],
      [15,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.498,6.249],[-5.87,2.592]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.76,0.72],[3.95,5.68,0.65],[6.69,8.41,0.65],[9.42,11.14,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.78,
    sill: false,
    ledge: 3.28,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-31-amsterdam",
  name: "Stettineiland 31",
  description: "De gevel aan de waterzijde is circa 5,7 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00928/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
