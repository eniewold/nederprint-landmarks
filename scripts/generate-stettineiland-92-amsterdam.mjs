// Stettineiland 92 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249604",
  origin: [120525.15,489763.77],
  groundHeight: 42.831,
  groundSamplePoints: [[5.512,-4.36],[5.089,-6.085],[6.187,-5.165]],
  groundNapM: -0.159,
  parts: [
  {
    vertices: [
      [-1.361,6.087,-0.55],
      [5.742,-2.404,-0.55],
      [1.352,-6.082,-0.55],
      [-5.752,2.408,-0.55],
      [0.308,4.092,-0.55],
      [-3.939,0.241,-0.55],
      [3.159,0.684,-0.55],
      [-1.234,-2.992,-0.55],
      [1.352,-6.082,9.869],
      [5.742,-2.404,9.898],
      [-1.234,-2.992,13.531],
      [-1.361,6.087,8.095],
      [-5.752,2.408,7.771],
      [0.308,4.092,9.609],
      [0.308,4.092,8.13],
      [-3.939,0.241,7.81],
      [-3.939,0.241,9.788],
      [3.159,0.684,13.555],
    ],
    faces: [
      [1,7,6],
      [7,1,2],
      [3,4,5],
      [4,3,0],
      [5,6,7],
      [6,5,4],
      [8,2,1],
      [1,9,8],
      [8,7,2],
      [7,8,10],
      [3,12,0],
      [11,0,12],
      [15,16,14],
      [13,14,16],
      [14,13,17],
      [6,4,14],
      [14,17,6],
      [12,3,5],
      [5,15,12],
      [6,17,9],
      [9,1,6],
      [15,5,7],
      [15,10,16],
      [10,15,7],
      [0,11,4],
      [14,4,11],
      [8,9,10],
      [17,10,9],
      [17,13,16],
      [16,10,17],
      [12,15,14],
      [14,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.353,-6.085],[5.742,-2.406]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.54,0.65],[7.55,9.67,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.31,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-92-amsterdam",
  name: "Stettineiland 92",
  description: "De gevel aan de waterzijde is circa 5,73 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00982/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
