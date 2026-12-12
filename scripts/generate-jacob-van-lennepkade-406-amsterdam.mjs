// Jacob van Lennepkade 406 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012158050",
  origin: [119034.62,486171.98],
  groundHeight: 43.851,
  groundSamplePoints: [[2.716,-6.843],[1.724,-7.224],[3.708,-6.461],[3.093,-7.823]],
  groundNapM: 0.861,
  parts: [
  {
    vertices: [
      [0.249,-6.352,-0.55],
      [-4.358,5.656,-0.55],
      [-2.372,6.417,-0.55],
      [-1.729,4.739,-0.55],
      [0.253,5.498,-0.55],
      [4.215,-4.828,-0.55],
      [-3.835,4.293,-0.55],
      [-1.781,4.876,-0.55],
      [-1.781,4.876,12.612],
      [-2.372,6.417,12.431],
      [0.253,5.498,15.245],
      [-1.729,4.739,15.238],
      [-1.781,4.876,15.234],
      [-4.358,5.656,12.558],
      [-3.835,4.293,12.718],
      [0.249,-6.352,15.542],
      [4.215,-4.828,15.556],
      [-3.835,4.293,15.222],
    ],
    faces: [
      [6,1,2],
      [6,7,3],
      [3,4,5],
      [3,0,6],
      [7,6,2],
      [0,3,5],
      [2,9,7],
      [8,7,9],
      [3,11,4],
      [10,4,11],
      [8,12,11],
      [3,7,8],
      [8,11,3],
      [1,13,9],
      [9,2,1],
      [13,1,6],
      [6,14,13],
      [15,0,5],
      [5,16,15],
      [4,10,5],
      [16,5,10],
      [14,6,0],
      [14,15,17],
      [15,14,0],
      [14,17,12],
      [12,8,14],
      [9,13,14],
      [14,8,9],
      [16,10,11],
      [17,15,11],
      [11,12,17],
      [16,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.248,-6.345],[4.215,-4.82]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.74,3.14,0.72],[4.41,6.33,0.65],[7.21,9.13,0.65],[10.1,12.02,0.65],[13.21,15.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.5,
    sill: false,
    ledge: 3.46,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-406-amsterdam",
  name: "Jacob van Lennepkade 406",
  description: "De gevel aan de waterzijde is circa 4,25 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01550/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
