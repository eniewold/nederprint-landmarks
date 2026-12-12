// Westlandgracht 239 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012128482",
  origin: [118142.8,484578.54],
  groundHeight: 43.637,
  groundSamplePoints: [[-7.053,-0.021],[-7.048,-1.614],[-7.058,1.571],[-8.103,-0.024]],
  groundNapM: 0.647,
  parts: [
  {
    vertices: [
      [5.706,-3.181,-0.55],
      [-5.694,-3.216,-0.55],
      [-5.713,3.153,-0.55],
      [5.686,3.189,-0.55],
      [2.291,-3.192,-0.55],
      [2.83,3.18,-0.55],
      [0.034,-3.199,-0.55],
      [-1.89,-3.205,-0.55],
      [-1.933,3.165,-0.55],
      [-0.046,3.171,-0.55],
      [2.83,3.18,15.242],
      [2.83,3.18,12.649],
      [-0.046,3.171,15.443],
      [5.686,3.189,12.61],
      [-5.694,-3.216,14.528],
      [-1.89,-3.205,17.66],
      [5.706,-3.181,12.618],
      [-5.713,3.153,14.547],
      [2.291,-3.192,12.664],
      [2.291,-3.192,15.242],
      [-1.933,3.165,17.66],
      [0.034,-3.199,15.399],
    ],
    faces: [
      [8,7,1],
      [1,2,8],
      [4,5,0],
      [5,3,0],
      [7,9,6],
      [9,7,8],
      [5,4,9],
      [6,9,4],
      [9,12,11],
      [11,5,9],
      [10,11,12],
      [5,11,13],
      [13,3,5],
      [14,1,7],
      [7,15,14],
      [3,13,0],
      [16,0,13],
      [14,2,1],
      [2,14,17],
      [16,4,0],
      [4,16,18],
      [11,10,18],
      [19,18,10],
      [2,17,8],
      [20,8,17],
      [21,7,6],
      [7,21,15],
      [8,20,12],
      [12,9,8],
      [18,6,4],
      [18,19,21],
      [6,18,21],
      [16,13,11],
      [11,18,16],
      [14,15,20],
      [20,17,14],
      [15,21,12],
      [12,20,15],
      [10,12,19],
      [21,19,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.713,3.168],[-5.693,-3.202]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.82,0.72],[4.01,5.82,0.65],[6.83,8.65,0.65],[9.66,11.47,0.65],[12.48,14.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.93,
    sill: false,
    ledge: 3.34,
  },
];

await canalBuilding(survey, facades, {
  slug: "westlandgracht-239-amsterdam",
  name: "Westlandgracht 239",
  description: "De gevel aan de waterzijde is circa 6,37 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-08-01_08-04-28_00123/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
