// Warmondstraat 63 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012110200",
  origin: [118376.72,485538.72],
  groundHeight: 43.598,
  groundSamplePoints: [[-6.479,-0.027],[-6.485,1.498],[-6.474,-1.552],[-7.529,-0.031]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [5.142,-3.045,-0.55],
      [-5.113,-3.081,-0.55],
      [-5.136,3.018,-0.55],
      [5.119,3.055,-0.55],
      [1.441,3.042,-0.55],
      [1.553,-3.058,-0.55],
      [-2.148,-3.071,-0.55],
      [-2.187,3.029,-0.55],
      [1.441,3.042,13.479],
      [1.441,3.042,13.167],
      [-2.187,3.029,18.923],
      [5.119,3.055,13.142],
      [-5.113,-3.081,13.967],
      [-2.148,-3.071,18.946],
      [5.142,-3.045,13.155],
      [-5.136,3.018,13.972],
      [1.553,-3.058,13.179],
      [1.553,-3.058,13.39],
    ],
    faces: [
      [7,6,1],
      [1,2,7],
      [5,4,3],
      [3,0,5],
      [4,6,7],
      [6,4,5],
      [7,10,9],
      [9,4,7],
      [8,9,10],
      [4,9,11],
      [11,3,4],
      [12,1,6],
      [6,13,12],
      [3,11,0],
      [14,0,11],
      [12,2,1],
      [2,12,15],
      [14,5,0],
      [5,14,16],
      [2,15,7],
      [10,7,15],
      [16,6,5],
      [16,17,13],
      [6,16,13],
      [9,8,17],
      [17,16,9],
      [13,15,12],
      [15,13,10],
      [14,11,16],
      [9,16,11],
      [10,13,8],
      [17,8,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.14,3.028],[-5.118,-3.072]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.8,0.72],[3.99,5.78,0.65],[6.79,8.57,0.65],[9.58,11.37,0.65],[12.38,14.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.81,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmondstraat-63-amsterdam",
  name: "Warmondstraat 63",
  description: "De gevel aan de waterzijde is circa 6,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_06_47_55_00721/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
