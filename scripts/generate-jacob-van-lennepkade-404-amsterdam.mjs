// Jacob van Lennepkade 404 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012160529",
  origin: [119038.74,486173.57],
  groundHeight: 43.872,
  groundSamplePoints: [[2.563,-6.908],[1.571,-7.289],[3.555,-6.526],[2.94,-7.888]],
  groundNapM: 0.882,
  parts: [
  {
    vertices: [
      [4.063,-4.892,-0.55],
      [0.095,-6.418,-0.55],
      [-3.867,3.908,-0.55],
      [-1.883,4.67,-0.55],
      [-2.526,6.35,-0.55],
      [-0.543,7.11,-0.55],
      [-2.075,5.171,-0.55],
      [-0.117,6.001,-0.55],
      [0.095,-6.418,15.61],
      [4.063,-4.892,15.598],
      [-2.526,6.35,12.489],
      [-2.075,5.171,12.569],
      [-0.543,7.11,12.488],
      [-1.883,4.67,15.344],
      [-3.867,3.908,15.351],
      [-2.075,5.171,15.332],
      [-0.117,6.001,12.563],
      [-0.117,6.001,15.324],
    ],
    faces: [
      [3,1,2],
      [7,6,4],
      [4,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [9,1,0],
      [1,9,8],
      [10,4,6],
      [6,11,10],
      [4,10,12],
      [12,5,4],
      [2,14,13],
      [13,3,2],
      [11,6,3],
      [11,13,15],
      [13,11,3],
      [14,2,1],
      [1,8,14],
      [5,12,7],
      [16,7,12],
      [16,17,9],
      [0,7,16],
      [16,9,0],
      [11,15,17],
      [17,16,11],
      [8,9,13],
      [13,14,8],
      [17,15,13],
      [17,13,9],
      [12,10,16],
      [11,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.095,-6.41],[4.062,-4.885]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.23,0.72],[4.14,6.08,0.65],[7.36,9.3,0.65],[10.09,12.03,0.65],[13.26,15.19,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.55,
    sill: false,
    ledge: 3.47,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-404-amsterdam",
  name: "Jacob van Lennepkade 404",
  description: "De gevel aan de waterzijde is circa 4,25 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01549/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
