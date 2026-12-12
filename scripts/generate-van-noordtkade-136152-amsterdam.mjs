// Van Noordtkade 136–152 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012153882",
  origin: [120605.02,489142.66],
  groundHeight: 44.269,
  groundSamplePoints: [[-1.393,-7.303],[-4.685,-6.586],[1.899,-8.02],[-1.617,-8.329]],
  groundNapM: 1.279,
  parts: [
  {
    vertices: [
      [-7.616,-4.208,-0.55],
      [-4.952,8.121,-0.55],
      [0.403,6.955,-0.55],
      [0.106,5.587,-0.55],
      [7.933,3.884,-0.55],
      [5.478,-7.415,-0.55],
      [-7.571,-4.572,-0.55],
      [-7.5,-4.234,-0.55],
      [-5.527,5.459,-0.55],
      [7.62,2.446,-0.55],
      [0.106,5.587,11.235],
      [0.403,6.955,11.052],
      [7.933,3.884,11.235],
      [-4.952,8.121,11.052],
      [-7.571,-4.572,13.975],
      [5.478,-7.415,13.974],
      [-7.5,-4.234,13.975],
      [-7.616,-4.208,13.975],
      [-5.527,5.459,13.979],
      [-5.527,5.459,11.408],
      [7.62,2.446,11.428],
      [7.62,2.446,13.979],
    ],
    faces: [
      [5,6,7],
      [7,0,8],
      [3,1,2],
      [3,4,9],
      [3,5,7],
      [1,3,8],
      [5,3,9],
      [8,3,7],
      [2,11,3],
      [10,3,11],
      [3,10,12],
      [12,4,3],
      [1,13,11],
      [11,2,1],
      [15,6,5],
      [6,15,14],
      [16,7,6],
      [6,14,16],
      [17,0,7],
      [7,16,17],
      [19,8,0],
      [19,17,18],
      [17,19,0],
      [13,1,8],
      [8,19,13],
      [20,21,15],
      [5,9,20],
      [20,15,5],
      [4,12,9],
      [20,9,12],
      [19,18,20],
      [21,20,18],
      [14,15,16],
      [18,17,16],
      [21,16,15],
      [21,18,16],
      [11,13,10],
      [20,12,10],
      [19,10,13],
      [19,20,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-7.69,-4.55],[5.478,-7.418]],
    margin: 0.24,
    bays: 5,
    entrance: 2,
    storeys: [[0.53,3.3,0.72],[4.49,6.75,0.65],[7.76,10.02,0.65],[11.03,13.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.93,
    sill: false,
    ledge: 3.82,
  },
];

await canalBuilding(survey, facades, {
  slug: "van-noordtkade-136152-amsterdam",
  name: "Van Noordtkade 136–152",
  description: "De gevel aan de waterzijde is circa 13,48 m breed met een uitstekende daklijst. Het model heeft 5 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00293/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
