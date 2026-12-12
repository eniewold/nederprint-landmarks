// Jacob van Lennepkade 392 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166646",
  origin: [119062.52,486182.9],
  groundHeight: 44.131,
  groundSamplePoints: [[2.619,-7.076],[3.605,-6.697],[1.633,-7.455],[2.996,-8.056]],
  groundNapM: 1.141,
  parts: [
  {
    vertices: [
      [4.107,-5.067,-0.55],
      [0.163,-6.583,-0.55],
      [-3.859,3.901,-0.55],
      [-1.944,4.636,-0.55],
      [-2.686,6.577,-0.55],
      [-0.66,7.355,-0.55],
      [-2.141,5.151,-0.55],
      [-0.04,5.741,-0.55],
      [0.163,-6.583,15.804],
      [4.107,-5.067,15.822],
      [-2.686,6.577,12.552],
      [-2.141,5.151,12.629],
      [-0.04,5.741,12.672],
      [-0.66,7.355,12.585],
      [-1.944,4.636,15.352],
      [-3.859,3.901,15.344],
      [-2.141,5.151,15.33],
      [-0.04,5.741,15.347],
      [-0.508,5.695,15.34],
      [-0.508,5.695,12.659],
    ],
    faces: [
      [3,1,2],
      [5,6,4],
      [6,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [8,1,0],
      [0,9,8],
      [10,4,6],
      [6,11,10],
      [5,13,7],
      [12,7,13],
      [4,10,5],
      [13,5,10],
      [2,15,3],
      [14,3,15],
      [11,6,3],
      [11,14,16],
      [14,11,3],
      [15,2,1],
      [1,8,15],
      [12,17,9],
      [0,7,12],
      [12,9,0],
      [11,16,19],
      [18,19,16],
      [19,18,12],
      [17,12,18],
      [8,9,14],
      [14,15,8],
      [18,16,14],
      [9,17,14],
      [18,14,17],
      [10,11,19],
      [12,13,19],
      [10,19,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.163,-6.574],[4.106,-5.058]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.6,3.06,0.72],[4.01,5.99,0.65],[7.29,9.27,0.65],[10.23,12.21,0.65],[13.18,15.16,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.76,
    sill: false,
    ledge: 3.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-392-amsterdam",
  name: "Jacob van Lennepkade 392",
  description: "De gevel aan de waterzijde is circa 4,22 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01544/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
