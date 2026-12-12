// Martin Vlaarkade 39–51 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012081178",
  origin: [120536.62,489105.51],
  groundHeight: 44.31,
  groundSamplePoints: [[6.228,4.007],[7.986,1.274],[4.47,6.741],[7.111,4.575]],
  groundNapM: 1.32,
  parts: [
  {
    vertices: [
      [-8.608,2.201,-0.55],
      [1.577,8.748,-0.55],
      [8.608,-2.187,-0.55],
      [-1.586,-8.741,-0.55],
      [0.338,-7.503,-0.55],
      [-8.263,1.661,-0.55],
      [-5.843,3.978,-0.55],
      [-5.843,3.978,11.242],
      [-8.608,2.201,11.171],
      [1.577,8.748,13.861],
      [-5.843,3.978,13.9],
      [-8.263,1.661,8.498],
      [-1.586,-8.741,8.469],
      [-8.263,1.661,11.245],
      [8.608,-2.187,13.857],
      [-0.526,-4.545,13.898],
      [-0.526,-4.545,8.574],
      [0.338,-7.503,8.54],
      [0.338,-7.503,13.901],
      [-5.479,3.394,8.6],
      [-5.479,3.394,11.321],
      [-5.479,3.394,13.9],
    ],
    faces: [
      [4,3,5],
      [5,0,6],
      [6,1,2],
      [6,4,5],
      [4,6,2],
      [0,8,6],
      [7,6,8],
      [7,10,9],
      [1,6,7],
      [7,9,1],
      [12,5,3],
      [5,12,11],
      [11,0,5],
      [11,13,8],
      [0,11,8],
      [1,9,14],
      [14,2,1],
      [18,16,17],
      [16,18,15],
      [17,4,2],
      [17,14,18],
      [14,17,2],
      [13,11,19],
      [19,20,13],
      [10,7,20],
      [20,21,10],
      [20,19,16],
      [20,15,21],
      [15,20,16],
      [12,3,4],
      [4,17,12],
      [8,13,20],
      [20,7,8],
      [9,10,21],
      [18,14,15],
      [9,21,15],
      [9,15,14],
      [19,11,16],
      [17,16,12],
      [11,12,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.608,-2.19],[1.577,8.744]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,3.27,0.72],[4.46,6.7,0.65],[7.71,9.94,0.65],[10.95,13.18,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 13.82,
    sill: false,
    ledge: 3.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "martin-vlaarkade-3951-amsterdam",
  name: "Martin Vlaarkade 39–51",
  description: "De gevel aan de waterzijde is circa 13,0 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_29_07_20_07_00064/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
