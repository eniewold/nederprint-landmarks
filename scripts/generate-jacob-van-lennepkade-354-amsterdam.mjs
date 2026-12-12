// Jacob van Lennepkade 354 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012156878",
  origin: [119155.02,486218.77],
  groundHeight: 43.598,
  groundSamplePoints: [[2.829,-7.446],[1.609,-7.902],[4.05,-6.991],[3.196,-8.43]],
  groundNapM: 0.608,
  parts: [
  {
    vertices: [
      [4.8,-5.282,-0.55],
      [-0.083,-7.103,-0.55],
      [-4.81,5.206,-0.55],
      [0.095,7.093,-0.55],
      [0.414,6.252,-0.55],
      [-4.498,4.396,-0.55],
      [-0.083,-7.103,14.1],
      [4.8,-5.282,14.075],
      [-4.498,4.396,13.697],
      [-4.81,5.206,11.694],
      [0.095,7.093,11.594],
      [0.414,6.252,13.671],
      [0.172,6.236,13.67],
      [0.172,6.236,13.509],
      [-2.8,5.474,12.745],
      [-2.8,5.474,13.674],
      [-2.981,4.97,13.689],
      [0.198,6.17,13.672],
    ],
    faces: [
      [4,0,1],
      [5,2,3],
      [5,4,1],
      [4,5,3],
      [7,1,0],
      [1,7,6],
      [8,5,1],
      [1,6,8],
      [9,2,5],
      [5,8,9],
      [2,9,10],
      [10,3,2],
      [4,11,0],
      [7,0,11],
      [3,10,4],
      [11,4,10],
      [14,15,13],
      [12,13,15],
      [15,14,16],
      [12,17,13],
      [8,16,14],
      [17,11,13],
      [9,8,14],
      [10,13,11],
      [9,14,10],
      [13,10,14],
      [7,11,17],
      [8,6,16],
      [12,15,17],
      [6,7,16],
      [16,17,15],
      [17,16,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.084,-7.092],[4.799,-5.271]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.61,0.72],[4.24,6.52,0.65],[7.53,9.82,0.65],[10.83,13.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.03,
    sill: false,
    ledge: 3.85,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-354-amsterdam",
  name: "Jacob van Lennepkade 354",
  description: "De gevel aan de waterzijde is circa 5,21 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_08-29-06_00414/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
