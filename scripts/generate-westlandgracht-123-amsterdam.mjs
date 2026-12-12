// Westlandgracht 123 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012110095",
  origin: [118141.18,485030.59],
  groundHeight: 44.541,
  groundSamplePoints: [[-6.84,-0.026],[-6.835,-1.551],[-6.846,1.499],[-7.89,-0.029]],
  groundNapM: 1.551,
  parts: [
  {
    vertices: [
      [-5.476,-3.079,-0.55],
      [-5.495,2.534,-0.55],
      [-5.402,2.551,-0.55],
      [-5.41,3.021,-0.55],
      [5.495,3.056,-0.55],
      [5.514,-3.043,-0.55],
      [1.147,3.042,-0.55],
      [0.946,-3.058,-0.55],
      [-2.128,3.032,-0.55],
      [-2.103,-3.068,-0.55],
      [0.946,-3.058,15.09],
      [0.946,-3.058,12.786],
      [1.147,3.042,12.723],
      [1.147,3.042,14.871],
      [5.514,-3.043,12.697],
      [5.495,3.056,12.638],
      [-2.103,-3.068,17.489],
      [-2.128,3.032,17.448],
      [-5.41,3.021,13.199],
      [-5.495,2.534,13.09],
      [-5.476,-3.079,13.122],
      [-5.402,2.551,13.21],
    ],
    faces: [
      [0,1,2],
      [2,3,8],
      [6,4,5],
      [8,7,9],
      [9,0,2],
      [7,8,6],
      [7,6,5],
      [8,9,2],
      [12,13,11],
      [10,11,13],
      [14,7,5],
      [7,14,11],
      [4,15,5],
      [14,5,15],
      [6,12,15],
      [15,4,6],
      [11,9,7],
      [11,10,16],
      [9,11,16],
      [8,17,12],
      [12,6,8],
      [13,12,17],
      [3,18,8],
      [17,8,18],
      [19,1,0],
      [0,20,19],
      [1,19,2],
      [21,2,19],
      [20,0,9],
      [9,16,20],
      [18,3,2],
      [2,21,18],
      [11,14,12],
      [15,12,14],
      [16,10,17],
      [13,17,10],
      [21,19,20],
      [21,16,17],
      [17,18,21],
      [16,21,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.501,3.029],[-5.48,-3.071]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.25,0.72],[4.44,6.65,0.65],[7.66,9.87,0.65],[10.88,13.09,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.73,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-123-amsterdam",
  name: "Westlandgracht 123",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_09_07_51_00559/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
