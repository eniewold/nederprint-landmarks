// Jacob van Lennepkade 261 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158658",
  origin: [119087.65,486126.87],
  groundHeight: 44.218,
  groundSamplePoints: [[-2.55,6.771],[-3.8,6.296],[-1.3,7.247],[-2.923,7.753]],
  groundNapM: 1.228,
  parts: [
  {
    vertices: [
      [-0.424,-6.428,-0.55],
      [-4.57,4.552,-0.55],
      [-2.419,5.35,-0.55],
      [-2.399,5.26,-0.55],
      [-0.0,6.169,-0.55],
      [-0.04,6.249,-0.55],
      [0.43,6.453,-0.55],
      [4.542,-4.487,-0.55],
      [0.034,6.281,-0.55],
      [0.797,5.478,-0.55],
      [-0.424,-6.428,16.68],
      [4.542,-4.487,16.704],
      [-0.04,6.249,16.925],
      [-0.0,6.169,16.924],
      [0.034,6.281,16.926],
      [0.034,6.281,14.25],
      [-4.57,4.552,16.905],
      [-2.419,5.35,16.914],
      [-2.399,5.26,16.913],
      [0.797,5.478,16.908],
      [0.43,6.453,14.055],
      [0.4,5.379,16.907],
    ],
    faces: [
      [4,5,8],
      [4,6,9],
      [9,7,0],
      [3,1,2],
      [6,4,8],
      [1,3,0],
      [3,4,9],
      [9,0,3],
      [10,0,7],
      [7,11,10],
      [13,5,4],
      [5,13,12],
      [5,12,15],
      [15,8,5],
      [14,15,12],
      [10,1,0],
      [1,10,16],
      [1,16,2],
      [17,2,16],
      [2,17,18],
      [18,3,2],
      [3,18,4],
      [13,4,18],
      [9,19,11],
      [11,7,9],
      [6,20,9],
      [19,9,20],
      [8,15,20],
      [20,6,8],
      [14,21,15],
      [20,15,19],
      [21,19,15],
      [10,11,21],
      [17,16,18],
      [14,12,13],
      [19,21,11],
      [10,18,16],
      [21,14,13],
      [18,10,21],
      [21,13,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.43,6.46],[-4.571,4.559]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.21,0.72],[4.4,6.6,0.65],[7.61,9.81,0.65],[10.82,13.02,0.65],[14.03,16.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.87,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-261-amsterdam",
  name: "Jacob van Lennepkade 261",
  description: "De gevel aan de waterzijde is circa 5,35 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_00469/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
