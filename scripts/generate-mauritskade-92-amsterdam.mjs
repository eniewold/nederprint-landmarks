// Mauritskade 92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012119432",
  origin: [123440.1,486338.62],
  groundHeight: 43.487,
  groundSamplePoints: [[-2.476,11.913],[-0.725,13.631],[-4.228,10.196],[-3.212,12.663]],
  groundNapM: 0.497,
  parts: [
  {
    vertices: [
      [0.828,7.401,-0.55],
      [2.262,3.045,-0.55],
      [6.072,-8.324,-0.55],
      [-4.074,-11.72,-0.55],
      [-5.887,-6.315,-0.55],
      [-0.956,-4.664,-0.55],
      [-5.038,7.513,-0.55],
      [1.969,14.385,-0.55],
      [4.72,11.603,-0.55],
      [4.49,11.489,-0.55],
      [4.546,11.271,-0.55],
      [-4.074,-11.72,15.693],
      [6.072,-8.324,15.721],
      [2.262,3.045,15.727],
      [0.828,7.401,15.73],
      [-5.887,-6.315,15.696],
      [4.546,11.271,15.743],
      [4.49,11.489,15.744],
      [4.72,11.603,15.744],
      [1.969,14.385,15.741],
      [-0.956,-4.664,15.709],
      [-5.038,7.513,15.716],
    ],
    faces: [
      [5,3,4],
      [9,7,8],
      [9,10,0],
      [3,5,2],
      [0,7,9],
      [1,2,5],
      [7,0,6],
      [6,1,5],
      [1,6,0],
      [11,3,2],
      [2,12,11],
      [0,14,13],
      [13,1,0],
      [11,4,3],
      [4,11,15],
      [10,16,14],
      [14,0,10],
      [9,17,16],
      [16,10,9],
      [17,9,8],
      [8,18,17],
      [7,19,8],
      [18,8,19],
      [4,15,5],
      [20,5,15],
      [20,6,5],
      [6,20,21],
      [6,21,7],
      [19,7,21],
      [1,13,12],
      [12,2,1],
      [15,11,20],
      [18,19,17],
      [14,16,17],
      [12,20,11],
      [17,19,14],
      [20,12,13],
      [21,14,19],
      [20,13,21],
      [14,21,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.972,14.385],[-5.034,7.514]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.12,0.65],[7.13,9.1,0.65],[10.11,12.07,0.65],[13.08,15.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.68,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-92-amsterdam",
  name: "Mauritskade 92",
  description: "De gevel aan de waterzijde is circa 9,81 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00725/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
