// Herengracht 583 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012178775",
  origin: [121641.46,486495.97],
  groundHeight: 44.282,
  groundSamplePoints: [[2.303,-7.203],[3.203,-6.95],[1.402,-7.457],[2.587,-8.214]],
  groundNapM: 1.292,
  parts: [
  {
    vertices: [
      [0.137,-6.422,-0.55],
      [-3.908,7.327,-0.55],
      [-2.092,7.777,-0.55],
      [-0.743,3.259,-0.55],
      [1.015,3.785,-0.55],
      [3.739,-5.408,-0.55],
      [-2.482,2.48,-0.55],
      [-0.764,3.327,-0.55],
      [3.273,-3.834,-0.55],
      [-0.307,-4.912,-0.55],
      [-0.764,3.327,10.926],
      [-2.092,7.777,11.009],
      [-0.743,3.259,16.511],
      [-0.764,3.327,16.52],
      [-2.482,2.48,11.089],
      [-2.482,2.48,16.492],
      [1.015,3.785,16.499],
      [-0.307,-4.912,15.493],
      [0.137,-6.422,13.405],
      [-3.908,7.327,11.177],
      [3.739,-5.408,13.29],
      [3.273,-3.834,15.469],
    ],
    faces: [
      [7,1,2],
      [3,4,8],
      [8,5,0],
      [1,7,6],
      [9,8,0],
      [3,6,7],
      [8,9,3],
      [6,3,9],
      [2,11,10],
      [10,7,2],
      [10,13,12],
      [3,7,10],
      [10,12,3],
      [14,15,13],
      [13,10,14],
      [3,12,16],
      [16,4,3],
      [18,9,0],
      [9,18,17],
      [1,19,11],
      [11,2,1],
      [14,6,9],
      [14,17,15],
      [17,14,9],
      [20,0,5],
      [0,20,18],
      [4,16,21],
      [21,8,4],
      [8,21,20],
      [20,5,8],
      [14,1,6],
      [1,14,19],
      [15,17,12],
      [12,13,15],
      [21,16,12],
      [21,12,17],
      [18,21,17],
      [21,18,20],
      [10,11,19],
      [19,14,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.136,-6.411],[3.738,-5.397]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,4.12,0.72],[5.2,7.41,0.58],[8.31,10.52,0.58],[11.42,13.63,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 13.99,
    sill: true,
    ledge: 4.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "herengracht-583-amsterdam",
  name: "Herengracht 583",
  description: "De gevel aan de waterzijde is circa 3,74 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_03-28-47_02175/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
