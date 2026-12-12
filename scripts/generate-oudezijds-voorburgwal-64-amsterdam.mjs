// Oudezijds Voorburgwal 64 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171326",
  origin: [121746.38,487533.76],
  groundHeight: 43.856,
  groundSamplePoints: [[7.333,-3.967],[6.81,-4.788],[7.855,-3.147],[8.218,-4.531]],
  groundNapM: 0.866,
  parts: [
  {
    vertices: [
      [7.24,-1.598,-0.55],
      [5.15,-4.88,-0.55],
      [-7.066,1.4,-0.55],
      [-5.309,4.637,-0.55],
      [-5.57,4.773,-0.55],
      [-5.411,5.073,-0.55],
      [-2.71,-0.839,-0.55],
      [-0.202,2.327,-0.55],
      [-0.202,2.327,12.234],
      [-0.202,2.327,9.326],
      [-2.71,-0.839,9.36],
      [-2.71,-0.839,12.292],
      [5.15,-4.88,12.445],
      [-5.57,4.773,9.289],
      [-5.309,4.637,9.291],
      [-5.411,5.073,9.286],
      [-7.066,1.4,9.327],
      [7.24,-1.598,12.382],
    ],
    faces: [
      [6,2,3],
      [3,4,5],
      [1,7,0],
      [7,1,6],
      [7,3,5],
      [3,7,6],
      [8,9,10],
      [10,11,8],
      [10,6,1],
      [10,12,11],
      [12,10,1],
      [13,4,3],
      [3,14,13],
      [15,5,4],
      [4,13,15],
      [5,15,7],
      [9,7,15],
      [14,3,2],
      [2,16,14],
      [0,17,1],
      [12,1,17],
      [9,8,17],
      [0,7,9],
      [9,17,0],
      [16,2,6],
      [6,10,16],
      [11,12,8],
      [17,8,12],
      [15,13,14],
      [10,9,14],
      [14,16,10],
      [15,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.149,-4.883],[7.239,-1.601]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.32,0.72],[4.4,6.24,0.58],[7.14,8.98,0.58],[9.88,11.71,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 12.35,
    sill: true,
    ledge: 3.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "oudezijds-voorburgwal-64-amsterdam",
  name: "Oudezijds Voorburgwal 64",
  description: "De gevel aan de waterzijde is circa 3,89 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_02044/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
