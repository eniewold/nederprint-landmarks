// Herengracht 371 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176595",
  origin: [120940.26,486869.65],
  groundHeight: 44.092,
  groundSamplePoints: [[-4.912,-0.211],[-4.948,-1.06],[-4.877,0.639],[-3.863,-0.255]],
  groundNapM: 1.102,
  parts: [
  {
    vertices: [
      [2.532,-1.374,-0.55],
      [-2.587,-2.025,-0.55],
      [-2.443,1.372,-0.55],
      [1.279,1.88,-0.55],
      [2.588,1.725,-0.55],
      [-0.005,1.705,-0.55],
      [-0.001,-1.696,-0.55],
      [1.279,1.88,10.878],
      [-0.005,1.705,12.101],
      [-2.443,1.372,9.397],
      [-2.587,-2.025,9.304],
      [-0.001,-1.696,12.172],
      [2.532,-1.374,9.758],
      [2.588,1.725,9.637],
    ],
    faces: [
      [0,3,4],
      [3,0,6],
      [6,1,2],
      [3,6,5],
      [5,6,2],
      [5,8,7],
      [7,3,5],
      [10,2,1],
      [2,10,9],
      [10,1,6],
      [6,11,10],
      [4,13,0],
      [12,0,13],
      [3,7,13],
      [13,4,3],
      [12,6,0],
      [6,12,11],
      [2,9,5],
      [8,5,9],
      [7,8,11],
      [12,13,7],
      [7,11,12],
      [11,9,10],
      [9,11,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.443,1.387],[-2.586,-2.01]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.82,0.72],[4.34,6.2,0.58],[7.1,8.96,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.88,
    sill: true,
    ledge: 4.06,
    top: {"center":1.7,"width":2.32,"peak":12.39,"eave":9.73,"form":"tuit","depth":0.17},
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-371-amsterdam",
  name: "Herengracht 371",
  description: "De gevel aan de waterzijde is circa 3,4 m breed met tuitgevel. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_06-42-40_00575/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
