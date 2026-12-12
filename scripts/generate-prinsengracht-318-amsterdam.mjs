// Prinsengracht 318 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169404",
  origin: [120607.61,486947.08],
  groundHeight: 43.674,
  groundSamplePoints: [[8.423,-0.724],[8.3,-2.167],[8.546,0.719],[9.469,-0.813]],
  groundNapM: 0.684,
  parts: [
  {
    vertices: [
      [6.834,-3.479,-0.55],
      [-7.317,-2.267,-0.55],
      [-6.823,3.503,-0.55],
      [7.325,2.291,-0.55],
      [2.43,-3.102,-0.55],
      [-7.094,0.334,-0.55],
      [2.835,2.676,-0.55],
      [2.835,2.676,13.916],
      [-6.823,3.503,13.511],
      [7.325,2.291,14.239],
      [2.835,2.676,14.274],
      [2.43,-3.102,13.86],
      [2.43,-3.102,14.272],
      [2.449,-2.829,14.273],
      [2.636,-0.16,14.273],
      [2.636,-0.16,18.299],
      [6.834,-3.479,14.239],
      [-7.094,0.334,18.413],
      [-7.317,-2.267,14.485],
      [2.819,2.445,14.274],
    ],
    faces: [
      [5,4,1],
      [5,2,6],
      [4,3,0],
      [6,4,5],
      [3,4,6],
      [2,8,6],
      [7,6,8],
      [7,10,9],
      [3,6,7],
      [7,9,3],
      [11,12,13],
      [15,13,14],
      [9,16,3],
      [0,3,16],
      [18,5,1],
      [5,18,17],
      [11,1,4],
      [1,11,18],
      [8,2,5],
      [5,17,8],
      [11,4,0],
      [11,16,12],
      [16,11,0],
      [14,19,15],
      [10,7,19],
      [18,11,13],
      [13,15,17],
      [17,18,13],
      [8,17,15],
      [19,7,8],
      [8,15,19],
      [16,9,14],
      [13,12,16],
      [19,14,9],
      [10,19,9],
      [13,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.832,-3.495],[7.324,2.276]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.68,0.72],[3.87,5.53,0.65],[6.54,8.21,0.65],[9.22,10.89,0.65],[11.9,13.56,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.2,
    sill: false,
    ledge: 3.2,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-318-amsterdam",
  name: "Prinsengracht 318",
  description: "De gevel aan de waterzijde is circa 5,79 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_02329/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
