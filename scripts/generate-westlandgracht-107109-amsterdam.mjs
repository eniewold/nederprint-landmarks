// Westlandgracht 107–109 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012102418",
  origin: [118141.3,485080.12],
  groundHeight: 43.647,
  groundSamplePoints: [[-7.129,-0.025],[-7.134,1.642],[-7.123,-1.692],[-8.179,-0.028]],
  groundNapM: 0.657,
  parts: [
  {
    vertices: [
      [-5.786,3.305,-0.55],
      [5.747,3.344,-0.55],
      [5.772,-3.53,-0.55],
      [5.272,-3.532,-0.55],
      [5.27,-3.323,-0.55],
      [-5.762,-3.363,-0.55],
      [1.434,3.329,-0.55],
      [1.783,-3.336,-0.55],
      [-2.975,3.315,-0.55],
      [-2.979,-3.353,-0.55],
      [1.783,-3.336,12.426],
      [5.27,-3.323,12.391],
      [-5.786,3.305,12.814],
      [-5.762,-3.363,12.868],
      [-2.979,-3.353,17.002],
      [5.272,-3.532,12.391],
      [5.772,-3.53,12.386],
      [5.747,3.344,12.397],
      [-2.975,3.315,16.988],
      [1.434,3.329,14.912],
      [1.434,3.329,12.441],
      [1.783,-3.336,14.76],
    ],
    faces: [
      [9,0,8],
      [4,1,2],
      [2,3,4],
      [6,9,8],
      [0,9,5],
      [1,4,6],
      [9,6,7],
      [7,6,4],
      [11,7,4],
      [7,11,10],
      [12,0,5],
      [5,13,12],
      [13,5,9],
      [9,14,13],
      [11,4,3],
      [3,15,11],
      [16,3,2],
      [3,16,15],
      [1,17,16],
      [16,2,1],
      [0,12,8],
      [18,8,12],
      [8,18,20],
      [20,6,8],
      [19,20,18],
      [6,20,17],
      [17,1,6],
      [20,19,21],
      [21,10,20],
      [10,9,7],
      [10,21,14],
      [9,10,14],
      [13,18,12],
      [18,13,14],
      [16,17,11],
      [11,15,16],
      [20,10,11],
      [20,11,17],
      [19,18,14],
      [14,21,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.79,3.314],[-5.767,-3.354]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,2.93,0.72],[4.12,6.29,0.65],[7.3,9.47,0.65],[10.48,12.64,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.56,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-107109-amsterdam",
  name: "Westlandgracht 107–109",
  description: "De gevel aan de waterzijde is circa 6,67 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_10_01_09_07_51_00549/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
